// Builds the booking row sent to the worker. Shared by Checkout and Confirmation, and kept
// out of Checkout.jsx so Confirmation can use it without pulling Stripe into the main bundle.
export function bookingPayload(draft, paymentStatus, extra = {}) {
  return {
    pkg: draft.pkg,
    addon: Boolean(draft.addon),
    coupon: draft.coupon || '',
    date: draft.date,
    time: draft.time,
    name: draft.info.name.trim(),
    phone: draft.info.phone.trim(),
    email: draft.info.email.trim(),
    vehicle: draft.info.vehicle.trim(),
    address: draft.info.address.trim(),
    payment_status: paymentStatus,
    ...extra,
  };
}
