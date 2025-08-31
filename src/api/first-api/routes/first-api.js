'use strict';

/**
 * first-api router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::first-api.first-api');
