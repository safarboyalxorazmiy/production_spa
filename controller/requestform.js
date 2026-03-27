var request = require('request');

module.exports = async function requestForm(body, url) {
    let headersOpt = {
      "content-type": "application/json",
    };
  
    return new Promise((resolve) => {
      request(
        {
        method:'post',
        url: `${process.env.server}`+ url,
        body: body,
        headers: headersOpt,
        json: true,
    }, async function (error, response, body) {
        resolve(body)
    });
  
    })
  }