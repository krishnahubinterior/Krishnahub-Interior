import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { tmpdir } from 'node:os';
import crypto from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { z } from 'zod';
import { posts, projects, services } from '../src/data.js';

const app = express();
const isServerless = Boolean(
  process.env.AWS_LAMBDA_FUNCTION_NAME
  || process.env.LAMBDA_TASK_ROOT
  || process.env.NETLIFY
  || process.env.VERCEL
);
const uploadsDirectory = isServerless
  ? path.join(tmpdir(), 'krishnahub-uploads')
  : path.resolve('uploads');
const vercelOrigins = [
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
].filter(Boolean).map((host) => `https://${host}`);
const allowedOrigins = Array.from(new Set([
  ...(process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',').map((x) => x.trim()).filter(Boolean),
  ...vercelOrigins,
]));

app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use('/uploads', express.static(uploadsDirectory, { dotfiles: 'deny', maxAge: '1d' }));

const quoteSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  location: { type: String, required: true, trim: true, maxlength: 160 },
  propertyType: { type: String, required: true, trim: true, maxlength: 80 },
  size: { type: Number, min: 100, max: 100000 },
  services: { type: String, trim: true, maxlength: 160 },
  budget: { type: String, trim: true, maxlength: 80 },
  preferredDate: { type: Date },
  description: { type: String, required: true, trim: true, maxlength: 5000 },
  referenceImageUrl: { type: String },
  status: { type: String, enum: ['new', 'contacted', 'in-progress', 'closed'], default: 'new' },
}, { timestamps: true });

const contentSchema = new mongoose.Schema({
  kind: { type: String, required: true, enum: ['projects', 'services', 'testimonials', 'posts', 'videos'] },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 180 },
  description: { type: String, trim: true, maxlength: 10000, default: '' },
  imageUrl: { type: String, trim: true, maxlength: 2000, default: '' },
  videoUrl: { type: String, trim: true, maxlength: 2000, default: '' },
  category: { type: String, trim: true, maxlength: 100, default: '' },
  location: { type: String, trim: true, maxlength: 160, default: '' },
  propertyType: { type: String, trim: true, maxlength: 100, default: '' },
  designStyle: { type: String, trim: true, maxlength: 100, default: '' },
  scope: { type: String, trim: true, maxlength: 500, default: '' },
  isDemo: { type: Boolean, default: false },
  published: { type: Boolean, default: false },
}, { timestamps: true });
contentSchema.index({ kind: 1, slug: 1 }, { unique: true });

const settingsSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true });
const uploadSchema = new mongoose.Schema({
  filename: { type: String, required: true, unique: true },
  contentType: { type: String, required: true },
  data: { type: Buffer, required: true },
}, { timestamps: true });
const Quote = mongoose.model('Quote', quoteSchema);
const Content = mongoose.model('Content', contentSchema);
const Settings = mongoose.model('Settings', settingsSchema);
const Upload = mongoose.model('Upload', uploadSchema);
const emptyBusinessSettings = {
  phone: '', email: '', whatsapp: '', address: '', city: '', googleMapsEmbedUrl: '',
  instagramUrl: '', facebookUrl: '', announcementText: '',
};
const businessSettingsSchema = z.object({
  phone: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().max(254).refine((value) => !value || z.email().safeParse(value).success, 'Enter a valid contact email.').optional().default(''),
  whatsapp: z.string().trim().max(20).optional().default(''),
  address: z.string().trim().max(300).optional().default(''),
  city: z.string().trim().max(120).optional().default(''),
  googleMapsEmbedUrl: z.string().trim().max(2000).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && ['www.google.com', 'maps.google.com'].includes(url.hostname) && url.pathname.includes('/maps');
    } catch { return false; }
  }, 'Use a secure Google Maps embed URL.').optional().default(''),
  instagramUrl: z.string().trim().max(2000).refine((value) => {
    if (!value) return true;
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  }, 'Enter a secure social profile URL.').optional().default(''),
  facebookUrl: z.string().trim().max(2000).refine((value) => {
    if (!value) return true;
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  }, 'Enter a secure social profile URL.').optional().default(''),
  announcementText: z.string().trim().max(180).optional().default(''),
}).strict();

const quoteInput = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(254),
  location: z.string().trim().min(2).max(160),
  propertyType: z.string().trim().min(2).max(80),
  size: z.coerce.number().min(100).max(100000).optional().or(z.literal('')),
  services: z.string().trim().max(160).optional(),
  budget: z.string().trim().max(80).optional(),
  preferredDate: z.string().optional(),
  description: z.string().trim().min(10).max(5000),
});

const mimeExtensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };
const storage = isServerless
  ? multer.memoryStorage()
  : multer.diskStorage({
    destination: (_req, _file, cb) => {
      try {
        mkdirSync(uploadsDirectory, { recursive: true });
        cb(null, uploadsDirectory);
      } catch (error) {
        cb(error);
      }
    },
    filename: (_req, file, cb) => {
      cb(null, `${crypto.randomUUID()}${mimeExtensions[file.mimetype]}`);
    },
  });
const imageUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!mimeExtensions[file.mimetype]) return cb(new Error('Reference images must be JPG, PNG, or WebP.'));
    cb(null, true);
  },
});

async function persistUploadedFile(file) {
  if (!file) return undefined;
  if (file.buffer) {
    const filename = `${crypto.randomUUID()}${mimeExtensions[file.mimetype]}`;
    await Upload.create({ filename, contentType: file.mimetype, data: file.buffer });
    return `/uploads/${filename}`;
  }
  return `/uploads/${file.filename}`;
}

app.get('/uploads/:filename', async (req, res, next) => {
  if (!/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(req.params.filename)) {
    return res.status(404).json({ error: 'File not found.' });
  }
  try {
    const file = await Upload.findOne({ filename: req.params.filename });
    if (!file) return res.status(404).json({ error: 'File not found.' });
    res.setHeader('Content-Type', file.contentType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(file.data);
  } catch (error) {
    return next(error);
  }
});

function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return res.status(401).json({ error: 'Authentication required.' });
  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
}

function parseOrRespond(schema, value, res) {
  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(' ') });
    return null;
  }
  return parsed.data;
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.get('/api/pricing/public', async (_req, res, next) => {
  try {
    const item = await Settings.findOne({ key: 'pricing' }).lean();
    if (!item) return res.json({ minRate: 1200, maxRate: 2600, isDemo: true });
    return res.json({ ...item.value, isDemo: false });
  } catch (error) { return next(error); }
});
app.get('/api/settings/public', async (_req, res, next) => {
  try {
    const item = await Settings.findOne({ key: 'business' }).lean();
    return res.json(item?.value || emptyBusinessSettings);
  } catch (error) { return next(error); }
});

app.post('/api/admin/login', async (req, res, next) => {
  try {
    const credentials = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(req.body);
    if (!credentials.success) return res.status(400).json({ error: 'Enter a valid email address and password.' });
    const { email, password } = credentials.data;
    const matches = email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase()
      && process.env.ADMIN_PASSWORD_HASH
      && await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
    if (!matches) return res.status(401).json({ error: 'Email or password is incorrect.' });
    const token = jwt.sign({ sub: email, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.json({ token });
  } catch (error) { return next(error); }
});

app.post('/api/quotes', imageUpload.single('referenceImage'), async (req, res, next) => {
  try {
    if (req.body.website) return res.status(400).json({ error: 'Unable to process this request.' });
    const input = parseOrRespond(quoteInput, req.body, res);
    if (!input) return;
    if (input.preferredDate && Number.isNaN(Date.parse(input.preferredDate))) return res.status(400).json({ error: 'Preferred date is invalid.' });
    const referenceImageUrl = await persistUploadedFile(req.file);
    const quote = await Quote.create({
      ...input,
      size: input.size === '' || input.size === undefined ? undefined : input.size,
      preferredDate: input.preferredDate || undefined,
      referenceImageUrl,
    });

    let notificationWarning;
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD && process.env.NOTIFY_EMAIL) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
          connectionTimeout: 5000,
          greetingTimeout: 5000,
          socketTimeout: 8000,
        });
        await transporter.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER,
          to: process.env.NOTIFY_EMAIL,
          subject: `New Krishnahub project enquiry — ${quote.name}`,
          text: `Name: ${quote.name}\nEmail: ${quote.email}\nPhone: ${quote.phone}\nLocation: ${quote.location}\nProperty: ${quote.propertyType}\nServices: ${quote.services || 'Not specified'}\n\n${quote.description}`,
        });
      } catch (error) {
        console.error('Quote notification email failed:', error.message);
        notificationWarning = 'Your enquiry was saved, but the team email notification could not be sent.';
      }
    } else {
      notificationWarning = 'Your enquiry was saved. Email notifications are not configured yet.';
    }
    return res.status(201).json({ message: 'Enquiry received.', id: quote._id, notificationWarning });
  } catch (error) { return next(error); }
});

app.get('/api/admin/quotes', requireAdmin, async (_req, res, next) => {
  try { return res.json(await Quote.find().sort({ createdAt: -1 }).lean()); }
  catch (error) { return next(error); }
});
app.patch('/api/admin/quotes/:id', requireAdmin, async (req, res, next) => {
  const parsed = parseOrRespond(z.object({ status: z.enum(['new', 'contacted', 'in-progress', 'closed']) }), req.body, res);
  if (!parsed) return;
  try {
    const updated = await Quote.findByIdAndUpdate(req.params.id, parsed, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
    return res.json(updated);
  } catch (error) { return next(error); }
});
app.post('/api/admin/upload', requireAdmin, imageUpload.single('image'), async (req, res, next) => {
  if (!req.file) return res.status(400).json({ error: 'Select an image to upload.' });
  try {
    const url = await persistUploadedFile(req.file);
    return res.status(201).json({ url });
  } catch (error) {
    return next(error);
  }
});
app.get('/api/admin/settings/business', requireAdmin, async (_req, res, next) => {
  try {
    const item = await Settings.findOne({ key: 'business' }).lean();
    return res.json(item?.value || emptyBusinessSettings);
  } catch (error) { return next(error); }
});
app.put('/api/admin/settings/business', requireAdmin, async (req, res, next) => {
  const parsed = parseOrRespond(businessSettingsSchema, req.body, res);
  if (!parsed) return;
  if (parsed.whatsapp && !/^\+?[0-9\s()-]{8,20}$/.test(parsed.whatsapp)) {
    return res.status(400).json({ error: 'Enter a valid WhatsApp number including its country code.' });
  }
  try {
    const item = await Settings.findOneAndUpdate({ key: 'business' }, { value: parsed }, { new: true, upsert: true, runValidators: true });
    return res.json(item.value);
  } catch (error) { return next(error); }
});

app.get('/api/admin/pricing', requireAdmin, async (_req, res, next) => {
  try {
    const item = await Settings.findOne({ key: 'pricing' }).lean();
    return res.json(item?.value || { minRate: 1200, maxRate: 2600 });
  } catch (error) { return next(error); }
});
app.put('/api/admin/pricing', requireAdmin, async (req, res, next) => {
  const parsed = parseOrRespond(z.object({
    minRate: z.number().positive().max(1000000),
    maxRate: z.number().positive().max(1000000),
  }).refine((data) => data.maxRate >= data.minRate, { message: 'Maximum rate must be at least the minimum rate.' }), req.body, res);
  if (!parsed) return;
  try {
    const item = await Settings.findOneAndUpdate({ key: 'pricing' }, { value: parsed }, { new: true, upsert: true, runValidators: true });
    return res.json(item.value);
  } catch (error) { return next(error); }
});

const contentKinds = new Set(['projects', 'services', 'testimonials', 'posts', 'videos']);
async function seedContent() {
  const seedSets = {
    services: services.map((item) => ({
      kind: 'services', title: item.name, slug: item.slug, description: item.description,
      imageUrl: item.image, category: item.category, published: true,
    })),
    projects: projects.map((item) => ({
      kind: 'projects', title: item.title, slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      description: 'Illustrative sample concept only. Not a completed Krishnahub Interior client project.',
      imageUrl: item.image, category: item.category, location: '', propertyType: item.type,
      designStyle: item.style, scope: item.scope, isDemo: true, published: true,
    })),
    posts: posts.map((item) => ({
      kind: 'posts', title: item.title, slug: item.slug, description: item.excerpt,
      imageUrl: item.image, category: item.category, published: true,
    })),
  };
  if (await Settings.exists({ key: 'content-seed-v1' })) return;
  for (const [kind, items] of Object.entries(seedSets)) {
    if (await Content.countDocuments({ kind }) === 0) await Content.insertMany(items);
  }
  await Settings.create({ key: 'content-seed-v1', value: true });
}

function validKind(req, res, next) {
  if (!contentKinds.has(req.params.kind)) return res.status(404).json({ error: 'Content collection not found.' });
  return next();
}
app.get('/api/content/:kind', validKind, async (req, res, next) => {
  try { return res.json(await Content.find({ kind: req.params.kind, published: true }).sort({ createdAt: -1 }).lean()); }
  catch (error) { return next(error); }
});
app.get('/api/admin/content/:kind', requireAdmin, validKind, async (req, res, next) => {
  try { return res.json(await Content.find({ kind: req.params.kind }).sort({ createdAt: -1 }).lean()); }
  catch (error) { return next(error); }
});
app.post('/api/admin/content/:kind', requireAdmin, validKind, async (req, res, next) => {
  const parsed = parseOrRespond(z.object({
    title: z.string().trim().min(1).max(180),
    slug: z.string().trim().min(1).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: z.string().max(10000).optional(),
    imageUrl: z.string().max(2000).optional(),
    videoUrl: z.string().max(2000).optional(),
    category: z.string().max(100).optional(),
    location: z.string().max(160).optional(),
    propertyType: z.string().max(100).optional(),
    designStyle: z.string().max(100).optional(),
    scope: z.string().max(500).optional(),
    isDemo: z.boolean().optional(),
    published: z.boolean().optional(),
  }), req.body, res);
  if (!parsed) return;
  try { return res.status(201).json(await Content.create({ ...parsed, kind: req.params.kind })); }
  catch (error) { return next(error); }
});
app.put('/api/admin/content/:kind/:id', requireAdmin, validKind, async (req, res, next) => {
  const parsed = parseOrRespond(z.object({
    title: z.string().trim().min(1).max(180).optional(),
    slug: z.string().trim().min(1).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    description: z.string().max(10000).optional(),
    imageUrl: z.string().max(2000).optional(),
    videoUrl: z.string().max(2000).optional(),
    category: z.string().max(100).optional(),
    location: z.string().max(160).optional(),
    propertyType: z.string().max(100).optional(),
    designStyle: z.string().max(100).optional(),
    scope: z.string().max(500).optional(),
    isDemo: z.boolean().optional(),
    published: z.boolean().optional(),
  }).strict().refine((value) => Object.keys(value).length > 0, { message: 'At least one field is required.' }), req.body, res);
  if (!parsed) return;
  try {
    const item = await Content.findOneAndUpdate({ _id: req.params.id, kind: req.params.kind }, parsed, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Content item not found.' });
    return res.json(item);
  } catch (error) { return next(error); }
});
app.delete('/api/admin/content/:kind/:id', requireAdmin, validKind, async (req, res, next) => {
  try {
    const item = await Content.findOneAndDelete({ _id: req.params.id, kind: req.params.kind });
    if (!item) return res.status(404).json({ error: 'Content item not found.' });
    return res.status(204).end();
  } catch (error) { return next(error); }
});

app.use((error, _req, res, _next) => {
  if (error instanceof multer.MulterError) return res.status(400).json({ error: error.code === 'LIMIT_FILE_SIZE' ? 'Reference image must be 5 MB or smaller.' : 'Reference image could not be uploaded.' });
  if (error.message?.includes('Reference images must')) return res.status(400).json({ error: error.message });
  if (error.code === 11000) return res.status(409).json({ error: 'An item with that slug already exists.' });
  console.error('API error:', error);
  return res.status(500).json({ error: 'Something went wrong. Please try again later.' });
});

let databaseConnection;

export async function connectDatabase() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD_HASH) {
    throw new Error('Missing required environment: MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH.');
  }
  if (process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long.');
  }
  if (mongoose.connection.readyState === 1) {
    if (databaseConnection) await databaseConnection;
    return;
  }
  if (!databaseConnection) {
    databaseConnection = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    })
      .then(seedContent);
  }
  const connection = databaseConnection;
  try {
    await connection;
  } finally {
    if (databaseConnection === connection) databaseConnection = undefined;
  }
}

export { app };
