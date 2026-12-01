import { useEffect, useState } from 'react';

export const emptyBusinessSettings = {
  phone: '', email: '', whatsapp: '', address: '', city: '', googleMapsEmbedUrl: '',
  instagramUrl: '', facebookUrl: '', announcementText: '',
};

let businessSettingsRequest;

export function useBusinessSettings() {
  const [settings, setSettings] = useState(emptyBusinessSettings);
  useEffect(() => {
    let active = true;
    if (!businessSettingsRequest) {
      businessSettingsRequest = fetch('/api/settings/public')
        .then(async (response) => {
          if (!response.ok) throw new Error(`Business settings request failed (${response.status}).`);
          return response.json();
        })
        .then((result) => ({ ...emptyBusinessSettings, ...result }))
        .catch((error) => {
          console.warn('Using unconfigured business contact details.', error.message);
          return emptyBusinessSettings;
        });
    }
    businessSettingsRequest.then((result) => { if (active) setSettings(result); });
    const updateSettings = (event) => {
      businessSettingsRequest = Promise.resolve(event.detail);
      setSettings(event.detail);
    };
    window.addEventListener('business-settings-updated', updateSettings);
    return () => {
      active = false;
      window.removeEventListener('business-settings-updated', updateSettings);
    };
  }, []);
  return settings;
}
