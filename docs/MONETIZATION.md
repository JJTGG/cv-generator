# Account-free monetization

## Decision

The product does not require customer accounts. The current revenue hypothesis is a free core CV builder plus optional one-time purchases. Paystack is the selected gateway for the planned checkout, subject to the owner's merchant eligibility, supported business location, and account setup.

## Free product

Keep one polished template, editing, local autosave, JSON backup/import, and PDF printing usable without payment. A user should be able to create and export a real CV without first paying.

## Paid product hypothesis

Test a one-time bundle containing a small, useful collection of premium templates and multiple named CV variants. Add cover-letter designs or other products only if users ask for them. Do not introduce a subscription until the app offers ongoing value that users repeatedly need.

## Account-free checkout and delivery

- Use Paystack-hosted checkout so CV Studio never handles card details.
- Collect the minimum buyer information needed for payment and delivering a purchase.
- Confirm payment on the server; do not unlock features based only on a browser success page.
- Deliver a purchase/license code by email and store the activated entitlement in the browser.
- Offer a documented restoration path for a cleared browser or replacement device.
- Make pricing, currency, what is included, refund policy, and license terms visible before checkout.

## Payment implementation gate

No live payment processing should be enabled until the owner has a verified Paystack merchant account, live credentials, and a configured webhook. Development and product work can proceed without those. Test-mode integration can begin later with test credentials; the live merchant account is only required before live transactions.

The payment endpoint also needs a production deployment and an email delivery method for license fulfillment. Those are implementation/service choices, not customer-account requirements.

## Revenue validation

1. Interview target users about their current CV workflow and what they would pay to improve.
2. Validate interest in specific premium features before building a large template library.
3. Try a one-time bundle first and measure checkout completion, refunds, and support requests.
4. Only test a recurring plan if return usage demonstrates a recurring need.

## Operational requirements

- Reconcile successful, failed, pending, and refunded transactions.
- Process webhook events idempotently and keep an audit trail without storing CV text.
- Provide a support contact and a clear refund/cancellation policy.
- Review provider fees, payout support, currency handling, and tax obligations for the owner's actual business location before publishing final prices.
