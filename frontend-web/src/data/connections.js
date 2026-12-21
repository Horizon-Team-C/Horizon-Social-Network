// connected: both people are linked.
// pending: `a` sent a request to `b`.
export const SEED_EDGES = [
  { a: 'u1', b: 'u2', status: 'connected' },
  { a: 'u1', b: 'u3', status: 'connected' },
  { a: 'u1', b: 'u6', status: 'connected' },
  { a: 'u2', b: 'u3', status: 'connected' },
  { a: 'u2', b: 'u4', status: 'connected' },
  { a: 'u2', b: 'u8', status: 'connected' },
  { a: 'u3', b: 'u5', status: 'connected' },
  { a: 'u4', b: 'u6', status: 'connected' },
  { a: 'u5', b: 'u9', status: 'connected' },
  { a: 'u6', b: 'u7', status: 'connected' },
  { a: 'u7', b: 'u8', status: 'connected' },
  { a: 'u9', b: 'u10', status: 'connected' },
  { a: 'u4', b: 'u1', status: 'pending' },
  { a: 'u5', b: 'u1', status: 'pending' },
  { a: 'u1', b: 'u7', status: 'pending' },
  { a: 'u9', b: 'u2', status: 'pending' },
];