import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotal,
  formatOrderWhatsAppMessage,
  formatCelebrationWhatsAppMessage,
  validateCelebrationForm,
  buildWhatsAppLink,
} from './restaurantLogic';
import { MenuItem, CartItem, CelebrationEnquiry } from '../types';

const sampleItem1: MenuItem = {
  id: 'item-1',
  name: 'Aleef Special Chicken Biryani',
  category: 'Biryani',
  description: 'Fragrant basmati rice cooked with succulent chicken and aromatic spices',
  price: 240,
  isVeg: false,
  isSoldOut: false,
  imageUrl: '/src/assets/images/aleef_dum_biryani_special_1793961674436.jpg',
};

const sampleItem2: MenuItem = {
  id: 'item-2',
  name: 'Paneer Butter Masala',
  category: 'Main Course',
  description: 'Cottage cheese cubes in rich butter tomato gravy',
  price: 210,
  isVeg: true,
  isSoldOut: false,
  imageUrl: '/src/assets/images/aleef_dum_biryani_special_1793961674436.jpg',
};

const soldOutItem: MenuItem = {
  id: 'item-3',
  name: 'Al Faham Arabian Chicken',
  category: 'Arabian Special',
  description: 'Charcoal grilled Arabian spiced chicken',
  price: 320,
  isVeg: false,
  isSoldOut: true,
  imageUrl: '/src/assets/images/aleef_tandoori_grill_platter_1793961673502.jpg',
};

test('calculateCartTotal correctly calculates subtotal and counts available items only', () => {
  const cart: CartItem[] = [
    { item: sampleItem1, quantity: 2 }, // 2 * 240 = 480
    { item: sampleItem2, quantity: 1 }, // 1 * 210 = 210
  ];

  const result = calculateCartTotal(cart);
  assert.equal(result.subtotal, 690);
  assert.equal(result.totalItems, 3);
  assert.equal(result.hasSoldOutItems, false);
});

test('calculateCartTotal detects sold-out items and excludes them from total', () => {
  const cart: CartItem[] = [
    { item: sampleItem1, quantity: 1 }, // 240
    { item: soldOutItem, quantity: 2 }, // sold out!
  ];

  const result = calculateCartTotal(cart);
  assert.equal(result.subtotal, 240);
  assert.equal(result.totalItems, 1);
  assert.equal(result.hasSoldOutItems, true);
});

test('formatOrderWhatsAppMessage generates properly formatted message with details', () => {
  const message = formatOrderWhatsAppMessage({
    restaurantName: 'Aleef Garden Restaurant',
    items: [{ item: sampleItem1, quantity: 2 }],
    orderType: 'Pickup',
    customerName: 'Karthik',
    contactNumber: '9876543210',
    notes: 'Less spicy please',
  });

  assert.match(message, /ALEEF GARDEN RESTAURANT/);
  assert.match(message, /Customer Name:\* Karthik/);
  assert.match(message, /Contact Number:\* 9876543210/);
  assert.match(message, /Aleef Special Chicken Biryani \[Non-Veg\] x 2 = ₹480/);
  assert.match(message, /Estimated Total Amount:\* ₹480/);
  assert.match(message, /Special Instructions:\* Less spicy please/);
});

test('validateCelebrationForm checks valid inputs and rejects missing fields', () => {
  const invalidResult = validateCelebrationForm({
    customerName: '',
    mobileNumber: '123',
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.customerName);
  assert.ok(invalidResult.errors.mobileNumber);

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 5);
  const validResult = validateCelebrationForm({
    customerName: 'Mohamed Farook',
    mobileNumber: '9876543210',
    whatsappNumber: '9876543210',
    eventType: 'Birthday Celebrations',
    eventDate: futureDate.toISOString().split('T')[0],
    preferredTime: '7:30 PM',
    guestCount: 25,
  });
  assert.equal(validResult.isValid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('buildWhatsAppLink formats URL with country code', () => {
  const link = buildWhatsAppLink('+91 63848 58266', 'Hello Aleef');
  assert.equal(link.startsWith('https://wa.me/916384858266?text='), true);
  assert.ok(link.includes('Hello%20Aleef'));
});
