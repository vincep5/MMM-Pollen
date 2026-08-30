/* Magic Mirror
 * Module: Pollen allergies
 *
 */
var NodeHelper = require('node_helper');

module.exports = NodeHelper.create({

  start: function () {
    console.log('MMM-Pollen helper started ...');
  },

  getData: async function (url) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Referer': url
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      this.sendSocketNotification('POLLEN_RESULT', result);
    } catch (error) {
      console.log("MMM-Pollen : Could not load data.", error);
    }
  },

  //Subclass socketNotificationReceived received.
  socketNotificationReceived: function(payload) {
    this.getData(payload);
  }
});
