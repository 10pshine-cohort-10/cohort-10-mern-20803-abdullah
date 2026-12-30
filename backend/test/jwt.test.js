const { expect } = require('chai');
const { generateToken, verifyToken, decodeToken } = require('../utils/jwt');

describe('JWT Utility Tests', () => {
  const testPayload = {
    id: 123,
    username: 'testuser',
    email: 'test@example.com'
  };

  let testToken;

  describe('generateToken()', () => {
    it('should generate a valid JWT token', () => {
      testToken = generateToken(testPayload);

      expect(testToken).to.be.a('string');
      expect(testToken.split('.')).to.have.lengthOf(3); // JWT has 3 parts
    });

    it('should generate different tokens for different payloads', () => {
      const token1 = generateToken({ id: 1 });
      const token2 = generateToken({ id: 2 });

      expect(token1).to.not.equal(token2);
    });
  });

  describe('verifyToken()', () => {
    it('should verify a valid token', () => {
      const decoded = verifyToken(testToken);

      expect(decoded).to.be.an('object');
      expect(decoded).to.have.property('id', testPayload.id);
      expect(decoded).to.have.property('username', testPayload.username);
      expect(decoded).to.have.property('email', testPayload.email);
      expect(decoded).to.have.property('iat'); // issued at
      expect(decoded).to.have.property('exp'); // expiration
    });

    it('should throw error for invalid token', () => {
      expect(() => {
        verifyToken('invalid.token.here');
      }).to.throw();
    });

    it('should throw error for malformed token', () => {
      expect(() => {
        verifyToken('not-a-jwt-token');
      }).to.throw();
    });

    it('should throw error for empty token', () => {
      expect(() => {
        verifyToken('');
      }).to.throw();
    });
  });

  describe('decodeToken()', () => {
    it('should decode token without verification', () => {
      const decoded = decodeToken(testToken);

      expect(decoded).to.be.an('object');
      expect(decoded).to.have.property('id', testPayload.id);
      expect(decoded).to.have.property('username', testPayload.username);
      expect(decoded).to.have.property('email', testPayload.email);
    });

    it('should return null for invalid token', () => {
      const decoded = decodeToken('invalid.token');

      expect(decoded).to.be.null;
    });
  });

  describe('Token Expiration', () => {
    it('should include expiration time in token', () => {
      const token = generateToken(testPayload);
      const decoded = verifyToken(token);

      expect(decoded).to.have.property('exp');
      expect(decoded.exp).to.be.a('number');
      expect(decoded.exp).to.be.greaterThan(decoded.iat);
    });

    it('should have correct expiration time (7 days)', () => {
      const token = generateToken(testPayload);
      const decoded = verifyToken(token);

      const expiresIn = decoded.exp - decoded.iat;
      const sevenDaysInSeconds = 7 * 24 * 60 * 60;

      // Allow 1 second tolerance
      expect(expiresIn).to.be.closeTo(sevenDaysInSeconds, 1);
    });
  });
});
