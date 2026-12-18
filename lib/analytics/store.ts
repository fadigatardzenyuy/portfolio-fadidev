import type { EventName } from './core';

/** One stored record: a page view or a key moment. No IP, no cookie, no personal data. */
export type StoredEvent = {
  ts: Date;
  type: 'pageview' | 'event';
  path: string;
  name: EventName | '';
  /** Your ?ref= tag from the link the visitor arrived on, e.g. "acme". */
  ref: string;
  /** External referrer host ('linkedin.com'), '' for direct. */
  referrer: string;
  country: string;
  city: string;
  device: string;
  browser: string;
  os: string;
  /** Daily-rotating anonymous ID (see visitorId). */
  visitor: string;
};
