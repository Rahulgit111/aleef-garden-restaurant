import {
  MenuItem,
  TodaysSpecial,
  CelebrationEnquiry,
  GalleryImage,
  RestaurantSettings,
  EnquiryStatus,
  CustomerOrder,
} from '../types';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_TODAYS_SPECIAL,
  INITIAL_ENQUIRIES,
  INITIAL_GALLERY,
  INITIAL_SETTINGS,
} from '../data/initialData';

const STORAGE_KEYS = {
  MENU: 'aleef_menu_items_v1',
  SPECIAL: 'aleef_todays_special_v1',
  ENQUIRIES: 'aleef_celebration_enquiries_v1',
  GALLERY: 'aleef_gallery_images_v1',
  SETTINGS: 'aleef_restaurant_settings_v1',
  ORDER_HISTORY: 'aleef_order_history_v1',
};

// Custom event & BroadcastChannel for cross-component and cross-tab/cross-window reactive updates
const DATA_CHANGE_EVENT = 'aleef_data_changed';
const SYNC_CHANNEL_NAME = 'aleef_restaurant_live_sync';
const SYNC_PING_KEY = 'aleef_last_sync_timestamp';

export function notifyDataChanged() {
  if (typeof window !== 'undefined') {
    const timestamp = Date.now().toString();

    // 1. Same tab/window reactive dispatch
    window.dispatchEvent(new CustomEvent(DATA_CHANGE_EVENT));

    // 2. Storage event trigger (guaranteed across all browser tabs of same origin)
    try {
      localStorage.setItem(SYNC_PING_KEY, timestamp);
    } catch (e) {
      console.warn('Storage sync ping error', e);
    }

    // 3. Cross-tab/cross-window BroadcastChannel broadcast
    if ('BroadcastChannel' in window) {
      try {
        const bc = new BroadcastChannel(SYNC_CHANNEL_NAME);
        bc.postMessage({ type: 'SYNC_UPDATE', timestamp });
        bc.close();
      } catch (e) {
        console.warn('BroadcastChannel error', e);
      }
    }
  }
}

export function subscribeToDataChanges(callback: () => void) {
  if (typeof window === 'undefined') return () => {};

  // 1. Handle in-window reactive events
  const handleLocal = () => callback();
  window.addEventListener(DATA_CHANGE_EVENT, handleLocal);

  // 2. Dedicated receiver BroadcastChannel
  let receiverChannel: BroadcastChannel | null = null;
  if ('BroadcastChannel' in window) {
    try {
      receiverChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      receiverChannel.onmessage = () => {
        callback();
      };
    } catch (e) {
      console.warn('Failed to open receiver channel', e);
    }
  }

  // 3. Browser storage event listener across tabs
  const handleStorage = (ev: StorageEvent) => {
    if (
      !ev.key ||
      ev.key === SYNC_PING_KEY ||
      Object.values(STORAGE_KEYS).includes(ev.key)
    ) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);

  // 4. Window focus re-check (when switching between tabs)
  let lastCheckedTime = localStorage.getItem(SYNC_PING_KEY) || '';
  const handleFocus = () => {
    const currentPing = localStorage.getItem(SYNC_PING_KEY) || '';
    if (currentPing !== lastCheckedTime) {
      lastCheckedTime = currentPing;
      callback();
    }
  };
  window.addEventListener('focus', handleFocus);

  // 5. Lightweight periodic polling backup (every 1.5s) to guarantee zero desync
  const pollInterval = setInterval(() => {
    const currentPing = localStorage.getItem(SYNC_PING_KEY) || '';
    if (currentPing !== lastCheckedTime) {
      lastCheckedTime = currentPing;
      callback();
    }
  }, 1500);

  return () => {
    window.removeEventListener(DATA_CHANGE_EVENT, handleLocal);
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('focus', handleFocus);
    clearInterval(pollInterval);
    if (receiverChannel) {
      try {
        receiverChannel.close();
      } catch (e) {
        console.warn(e);
      }
    }
  };
}

// ----------------- MENU SERVICE -----------------
export function getMenuItems(): MenuItem[] {
  if (typeof window === 'undefined') return INITIAL_MENU_ITEMS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MENU);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(INITIAL_MENU_ITEMS));
      return INITIAL_MENU_ITEMS;
    }
    const parsed: MenuItem[] = JSON.parse(raw);
    const initialMap = new Map(INITIAL_MENU_ITEMS.map((item) => [item.id, item]));
    const migrated = parsed.map((item) => {
      if (!item.dietaryTags) {
        const fallback = initialMap.get(item.id);
        return {
          ...item,
          dietaryTags: fallback?.dietaryTags || [],
        };
      }
      return item;
    });
    return migrated;
  } catch (e) {
    console.error('Failed to parse menu items from storage', e);
    return INITIAL_MENU_ITEMS;
  }
}

export function saveMenuItem(item: MenuItem): void {
  const current = getMenuItems();
  const index = current.findIndex((i) => i.id === item.id);
  let updated: MenuItem[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = item;
  } else {
    updated = [item, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(updated));
  notifyDataChanged();
}

export function deleteMenuItem(id: string): void {
  const current = getMenuItems();
  const updated = current.filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(updated));
  notifyDataChanged();
}

export function toggleMenuItemSoldOut(id: string): boolean {
  const current = getMenuItems();
  let newStatus = false;
  const updated = current.map((item) => {
    if (item.id === id) {
      newStatus = !item.isSoldOut;
      return { ...item, isSoldOut: newStatus };
    }
    return item;
  });
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(updated));
  notifyDataChanged();
  return newStatus;
}

// ----------------- TODAY'S SPECIAL SERVICE -----------------
export function getTodaysSpecial(): TodaysSpecial {
  if (typeof window === 'undefined') return INITIAL_TODAYS_SPECIAL;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SPECIAL);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SPECIAL, JSON.stringify(INITIAL_TODAYS_SPECIAL));
      return INITIAL_TODAYS_SPECIAL;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse todays special from storage', e);
    return INITIAL_TODAYS_SPECIAL;
  }
}

export function updateTodaysSpecial(special: TodaysSpecial): void {
  localStorage.setItem(STORAGE_KEYS.SPECIAL, JSON.stringify(special));
  notifyDataChanged();
}

// ----------------- CELEBRATION ENQUIRIES SERVICE -----------------
export function getCelebrationEnquiries(): CelebrationEnquiry[] {
  if (typeof window === 'undefined') return INITIAL_ENQUIRIES;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ENQUIRIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(INITIAL_ENQUIRIES));
      return INITIAL_ENQUIRIES;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse enquiries from storage', e);
    return INITIAL_ENQUIRIES;
  }
}

export function addCelebrationEnquiry(
  enquiryData: Omit<CelebrationEnquiry, 'id' | 'status' | 'createdAt'>
): CelebrationEnquiry {
  const current = getCelebrationEnquiries();
  const newEnquiry: CelebrationEnquiry = {
    ...enquiryData,
    id: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  const updated = [newEnquiry, ...current];
  localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(updated));
  notifyDataChanged();
  return newEnquiry;
}

export function updateCelebrationStatus(id: string, status: EnquiryStatus): void {
  const current = getCelebrationEnquiries();
  const updated = current.map((enq) => (enq.id === id ? { ...enq, status } : enq));
  localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(updated));
  notifyDataChanged();
}

export function deleteCelebrationEnquiry(id: string): void {
  const current = getCelebrationEnquiries();
  const updated = current.filter((enq) => enq.id !== id);
  localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(updated));
  notifyDataChanged();
}

// ----------------- GALLERY SERVICE -----------------
export function getGalleryImages(): GalleryImage[] {
  if (typeof window === 'undefined') return INITIAL_GALLERY;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GALLERY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
      return INITIAL_GALLERY;
    }
    const parsed: GalleryImage[] = JSON.parse(raw);
    // If cached gallery still has legacy non-authentic images or doesn't have the real photos, migrate:
    const hasLegacyPhotos = parsed.some(
      (img) =>
        img.imageUrl.includes('aleef_restaurant_exterior') ||
        img.imageUrl.includes('aleef_rooftop_garden_dining') ||
        img.imageUrl.includes('aleef_celebration_party')
    );
    if (hasLegacyPhotos || parsed.length < INITIAL_GALLERY.length) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
      return INITIAL_GALLERY;
    }
    return parsed;
  } catch (e) {
    console.error('Failed to parse gallery from storage', e);
    return INITIAL_GALLERY;
  }
}

export function addGalleryImage(image: GalleryImage): void {
  const current = getGalleryImages();
  const updated = [image, ...current];
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(updated));
  notifyDataChanged();
}

export function deleteGalleryImage(id: string): void {
  const current = getGalleryImages();
  const updated = current.filter((img) => img.id !== id);
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(updated));
  notifyDataChanged();
}

// ----------------- SETTINGS SERVICE -----------------
export function getRestaurantSettings(): RestaurantSettings {
  if (typeof window === 'undefined') return INITIAL_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SETTINGS));
      return INITIAL_SETTINGS;
    }
    const parsed = JSON.parse(raw);
    // If user updated initialData, make sure fresh contact details sync
    if (parsed.phone === '+91 63848 58266' || parsed.whatsapp === '+91 63848 58266' || !parsed.landmark?.includes('Main John Dewey')) {
      const merged = { ...parsed, ...INITIAL_SETTINGS };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
      return merged;
    }
    return parsed;
  } catch (e) {
    console.error('Failed to parse settings from storage', e);
    return INITIAL_SETTINGS;
  }
}

export function updateRestaurantSettings(settings: RestaurantSettings): void {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  notifyDataChanged();
}

// ----------------- CUSTOMER ORDER HISTORY SERVICE -----------------
export function getOrderHistory(): CustomerOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDER_HISTORY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse order history', e);
    return [];
  }
}

export function addCustomerOrder(
  order: Omit<CustomerOrder, 'id' | 'createdAt'>
): CustomerOrder {
  const current = getOrderHistory();
  const newOrder: CustomerOrder = {
    ...order,
    id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
  };
  const updated = [newOrder, ...current];
  try {
    localStorage.setItem(STORAGE_KEYS.ORDER_HISTORY, JSON.stringify(updated));
    notifyDataChanged();
  } catch (e) {
    console.error('Failed to save order history', e);
  }
  return newOrder;
}

export function clearOrderHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.ORDER_HISTORY);
    notifyDataChanged();
  } catch (e) {
    console.error('Failed to clear order history', e);
  }
}

// Reset all to defaults
export function resetDataToDefaults(): void {
  localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(INITIAL_MENU_ITEMS));
  localStorage.setItem(STORAGE_KEYS.SPECIAL, JSON.stringify(INITIAL_TODAYS_SPECIAL));
  localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(INITIAL_ENQUIRIES));
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SETTINGS));
  notifyDataChanged();
}
