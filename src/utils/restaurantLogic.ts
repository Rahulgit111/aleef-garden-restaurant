import { CartItem, CelebrationEnquiry } from '../types';

/**
 * Calculates subtotal, total items and counts any sold-out items currently in cart.
 */
export function calculateCartTotal(items: CartItem[]): {
  subtotal: number;
  totalItems: number;
  hasSoldOutItems: boolean;
} {
  let subtotal = 0;
  let totalItems = 0;
  let hasSoldOutItems = false;

  for (const cartItem of items) {
    if (cartItem.item.isSoldOut) {
      hasSoldOutItems = true;
    } else {
      subtotal += cartItem.item.price * cartItem.quantity;
      totalItems += cartItem.quantity;
    }
  }

  return {
    subtotal,
    totalItems,
    hasSoldOutItems,
  };
}

/**
 * Formats WhatsApp message for online food ordering.
 */
export function formatOrderWhatsAppMessage(order: {
  restaurantName: string;
  items: CartItem[];
  orderType: 'Pickup' | 'Delivery';
  customerName: string;
  contactNumber: string;
  deliveryAddress?: string;
  notes?: string;
}): string {
  const { subtotal } = calculateCartTotal(order.items);
  const validItems = order.items.filter((ci) => !ci.item.isSoldOut && ci.quantity > 0);

  const lines: string[] = [
    `*NEW FOOD ORDER - ${order.restaurantName.toUpperCase()}*`,
    `----------------------------------------`,
    `*Customer Name:* ${order.customerName.trim()}`,
    `*Contact Number:* ${order.contactNumber.trim()}`,
    `*Order Preference:* ${order.orderType}`,
  ];

  if (order.orderType === 'Delivery' && order.deliveryAddress) {
    lines.push(`*Delivery Address:* ${order.deliveryAddress.trim()}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`*ORDER ITEMS:*`);

  validItems.forEach((ci, index) => {
    const itemTotal = ci.item.price * ci.quantity;
    const vegBadge = ci.item.isVeg ? '[Veg]' : '[Non-Veg]';
    lines.push(`${index + 1}. ${ci.item.name} ${vegBadge} x ${ci.quantity} = ₹${itemTotal}`);
  });

  lines.push(`----------------------------------------`);
  lines.push(`*Estimated Total Amount:* ₹${subtotal}`);

  if (order.notes && order.notes.trim()) {
    lines.push(`*Special Instructions:* ${order.notes.trim()}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`Please confirm this order and let me know the preparation time. Thank you!`);

  return lines.join('\n');
}

/**
 * Formats WhatsApp message for celebration enquiries.
 */
export function formatCelebrationWhatsAppMessage(
  enquiry: CelebrationEnquiry,
  restaurantName: string
): string {
  const lines: string[] = [
    `*CELEBRATION ENQUIRY - ${restaurantName.toUpperCase()}*`,
    `----------------------------------------`,
    `*Event Type:* ${enquiry.eventType}`,
    `*Customer Name:* ${enquiry.customerName}`,
    `*Mobile Number:* ${enquiry.mobileNumber}`,
    `*WhatsApp Number:* ${enquiry.whatsappNumber}`,
    `*Event Date:* ${enquiry.eventDate}`,
    `*Preferred Time:* ${enquiry.preferredTime}`,
    `*Estimated Guests:* ${enquiry.guestCount}`,
  ];

  if (enquiry.email) {
    lines.push(`*Email:* ${enquiry.email}`);
  }

  if (enquiry.specialRequirements && enquiry.specialRequirements.trim()) {
    lines.push(`*Special Requirements / Decor:* ${enquiry.specialRequirements.trim()}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`*Enquiry Reference ID:* ${enquiry.id}`);
  lines.push(`Status: Pending Confirmation`);
  lines.push(`Hello Aleef Garden Restaurant team, I would like to book my celebration. Please check availability and contact me.`);

  return lines.join('\n');
}

/**
 * Validates Celebration Enquiry Form.
 */
export function validateCelebrationForm(form: {
  customerName?: string;
  mobileNumber?: string;
  whatsappNumber?: string;
  eventType?: string;
  eventDate?: string;
  preferredTime?: string;
  guestCount?: number;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!form.customerName || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters)';
  }

  const phoneRegex = /^[0-9]{10}$/;
  const cleanMobile = (form.mobileNumber || '').replace(/\D/g, '');
  if (cleanMobile.length < 10) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number';
  }

  const cleanWhatsapp = (form.whatsappNumber || '').replace(/\D/g, '');
  if (cleanWhatsapp.length < 10) {
    errors.whatsappNumber = 'Please enter a valid 10-digit WhatsApp number';
  }

  if (!form.eventType) {
    errors.eventType = 'Please select a celebration event type';
  }

  if (!form.eventDate) {
    errors.eventDate = 'Please select the event date';
  } else {
    const selectedDate = new Date(form.eventDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.eventDate = 'Event date cannot be in the past';
    }
  }

  if (!form.preferredTime) {
    errors.preferredTime = 'Please select your preferred time slot';
  }

  if (!form.guestCount || form.guestCount < 1) {
    errors.guestCount = 'Guest count must be at least 1';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds direct WhatsApp URL with phone number and pre-filled text.
 */
export function buildWhatsAppLink(phoneNumber: string, message: string): string {
  // Clean phone number: remove +, spaces, dashes
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  // Default to India country code 91 if 10 digits
  const fullNumber = cleanNumber.length === 10 ? `91${cleanNumber}` : cleanNumber;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
