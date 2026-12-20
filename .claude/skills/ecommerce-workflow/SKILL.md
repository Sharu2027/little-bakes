---
name: ecommerce-workflow
description: E-commerce ordering, cart management, checkout, order tracking, and WhatsApp integration for Little Bakes.
---

# E-Commerce Workflow Standards (Little Bakes)

## Purpose
Define the business logic, transaction workflows, and ordering pipelines specific to Little Bakes (home bakery in Hyderabad), including WhatsApp order integration, cart management, inventory validation, and order tracking.

## Technical Standards
- **Cart Management**: Local state combined with persistent backend synchronization for logged-in users.
- **Order Flow**: Browse Menu -> Add to Cart -> Customization (e.g., Cake Message, Egg/Eggless option) -> Checkout & Address Entry -> Order Placement -> Confirmation + WhatsApp Direct Dispatch.
- **Notifications**: Automated WhatsApp API link generation (`https://wa.me/...`) pre-filled with order details for direct baker-customer communication, plus email/SMS order status updates.

## Implementation Guidelines
- **Product Options**: Support specific bakery variants:
  - Egg vs. Eggless selector.
  - Weight variants (e.g., 0.5kg, 1kg, 2kg).
  - Custom text inscriptions on cakes.
- **Inventory Check**: Validate stock availability in real-time at the moment of checkout placement to prevent overselling of freshly baked batches.
- **Status Workflow**:
  1. `pending`: Order placed, awaiting payment confirmation / baker review.
  2. `confirmed`: Order accepted by Little Bakes kitchen.
  3. `baking`: Pastries/Cakes in preparation.
  4. `out_for_delivery`: Dispatched to delivery address (LB Nagar, Dilsukhnagar, etc.).
  5. `completed`: Delivered successfully.

## Coding Best Practices
- Ensure idempotency for order creation and payment processing to avoid duplicate orders.
- Handle decimal arithmetic precisely for prices and weights (using Python's `Decimal` type, never raw floats).
- Provide clear error messaging if items go out of stock during checkout.

## Security Requirements
- Protect customer phone numbers and delivery addresses against unauthorized enumeration.
- Validate order total calculations on the backend (never trust client-side price calculations).

## Testing Requirements
- End-to-end checkout flow simulation tests.
- Inventory deduction concurrency testing.

## When Claude Should Activate
Claude should activate this skill whenever building or modifying cart logic, checkout APIs, order state machines, product customization features, or WhatsApp integration workflows for Little Bakes.
