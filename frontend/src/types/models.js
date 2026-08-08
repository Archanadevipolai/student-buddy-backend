/**
 * Shared shapes documented with JSDoc (plain JavaScript project — no TypeScript).
 * These mirror the Mongoose models in the existing backend (src/models).
 *
 * @typedef {Object} User
 * @property {string} _id
 * @property {string} name
 * @property {string} email
 * @property {boolean} [isVerified]
 * @property {string} [createdAt]
 *
 * @typedef {Object} Problem
 * @property {string} _id
 * @property {string} title
 * @property {string} [difficulty]
 * @property {string} [platform]
 * @property {string[]} [topics]
 * @property {string} [notes]
 * @property {boolean} [isBookmarked]
 * @property {boolean} [isSolved]
 * @property {string} [nextRevisionDate]
 * @property {string} [createdAt]
 *
 * @typedef {Object} ApiResponse
 * @property {boolean} success
 * @property {string} [message]
 * @property {*} [data]
 */

export {};
