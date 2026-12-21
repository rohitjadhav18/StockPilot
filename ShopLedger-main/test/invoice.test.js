const test = require('node:test');
const assert = require('node:assert/strict');

const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function order(id, items, coupon) {
  return { id, items, coupon: coupon || '' };
}

test('CURRENT BEHAVIOUR: #1008 invoice matches checkout for all-18% items', function () {
  const sample = order(1008, [
    { id: 8, name: 'Assam CTC Masala Chai 250g', price: 140, qty: 1, hsn: '0902', gstRate: 18 },
    { id: 12, name: 'Kokum Sherbet Concentrate 750ml', price: 180, qty: 2, hsn: '2106', gstRate: 18 }
  ]);
  const actual = invoice.computeInvoiceFigures(sample);
  const checkout = pricing.computeTotals(sample.items, sample.coupon);

  assert.equal(actual.subtotal, 500);
  assert.equal(actual.tax, 90);
  assert.equal(actual.total, 590);
  assert.equal(checkout.subtotal, 500);
  assert.equal(checkout.tax, 90);
  assert.equal(checkout.total, 590);
});

test('invoice matches checkout for seeded orders #1001, #1002, #1004, and #1008', function () {
  const cases = [
    {
      sample: order(1001, [
        { id: 8, name: 'Assam CTC Masala Chai 250g', price: 140, qty: 2, hsn: '0902', gstRate: 18 },
        { id: 2, name: 'Unpolished Toor Dal 1kg', price: 165, qty: 2, hsn: '0713', gstRate: 5 }
      ]),
      expected: { subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9, gst: [18, 5], lineTax: [50.4, 16.5] }
    },
    {
      sample: order(1002, [
        { id: 1, name: 'Indrayani Basmati Rice 5kg', price: 640, qty: 1, hsn: '1006', gstRate: 5 },
        { id: 4, name: 'Cold-Pressed Sunflower Oil 1L', price: 190, qty: 2, hsn: '1512', gstRate: 5 }
      ], 'SAVE10'),
      expected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, gst: [5, 5], lineTax: [28.8, 17.1] }
    },
    {
      sample: order(1004, [
        { id: 5, name: 'Cold-Pressed Groundnut Oil 5L', price: 1120, qty: 2, hsn: '1508', gstRate: 5 }
      ], 'SAVE10'),
      expected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, gst: [5], lineTax: [104.5] }
    },
    {
      sample: order(1008, [
        { id: 8, name: 'Assam CTC Masala Chai 250g', price: 140, qty: 1, hsn: '0902', gstRate: 18 },
        { id: 12, name: 'Kokum Sherbet Concentrate 750ml', price: 180, qty: 2, hsn: '2106', gstRate: 18 }
      ]),
      expected: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590, gst: [18, 18], lineTax: [25.2, 64.8] }
    }
  ];
  cases.sort((a, b) => b.expected.subtotal - a.expected.subtotal);

  for (const { sample, expected } of cases) {
    const actual = invoice.computeInvoiceFigures(sample);
    const checkout = pricing.computeTotals(sample.items, sample.coupon);

    assert.deepEqual(
      { subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total },
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, cgst: checkout.cgst, sgst: checkout.sgst, total: checkout.total },
      `invoice totals should match checkout for order #${sample.id}`
    );
    assert.deepEqual(
      { subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total },
      { subtotal: expected.subtotal, discount: expected.discount, tax: expected.tax, cgst: expected.cgst, sgst: expected.sgst, total: expected.total }
    );
    assert.deepEqual(actual.rows.map((row) => row.gstPercent), expected.gst);
    assert.deepEqual(actual.rows.map((row) => row.lineTax), expected.lineTax);
  }
});
