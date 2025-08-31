'use strict';

/**
 * first-api service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::first-api.first-api');
