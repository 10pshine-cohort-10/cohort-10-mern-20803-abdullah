const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../server');

const expect = chai.expect;
chai.use(chaiHttp);

describe('Server API Tests', () => {
  describe('GET /health', () => {
    it('should return health check status', (done) => {
      chai.request(app)
        .get('/health')
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(200);
          expect(res.body).to.be.an('object');
          expect(res.body).to.have.property('status', 'OK');
          expect(res.body).to.have.property('message');
          expect(res.body).to.have.property('timestamp');
          done();
        });
    });
  });

  describe('GET /nonexistent', () => {
    it('should return 404 for non-existent routes', (done) => {
      chai.request(app)
        .get('/nonexistent')
        .end((err, res) => {
          expect(res).to.have.status(404);
          expect(res.body).to.be.an('object');
          expect(res.body).to.have.property('error', 'Not Found');
          done();
        });
    });
  });
});
