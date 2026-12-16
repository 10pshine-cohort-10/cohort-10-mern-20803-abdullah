const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../server');

const expect = chai.expect;
chai.use(chaiHttp);

describe('Notes API Tests', () => {
  let createdNoteId;

  describe('POST /api/notes', () => {
    it('should create a new note', (done) => {
      const note = {
        title: 'Test Note',
        content: 'This is a test note content',
      };

      chai.request(app)
        .post('/api/notes')
        .send(note)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(201);
          expect(res.body).to.be.an('object');
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('data');
          expect(res.body.data).to.have.property('id');
          expect(res.body.data).to.have.property('title', 'Test Note');
          createdNoteId = res.body.data.id;
          done();
        });
    });

    it('should return 400 if title is missing', (done) => {
      const note = {
        content: 'Content without title',
      };

      chai.request(app)
        .post('/api/notes')
        .send(note)
        .end((err, res) => {
          expect(res).to.have.status(400);
          expect(res.body).to.have.property('error');
          done();
        });
    });
  });

  describe('GET /api/notes', () => {
    it('should get all notes', (done) => {
      chai.request(app)
        .get('/api/notes')
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(200);
          expect(res.body).to.be.an('object');
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('data');
          expect(res.body.data).to.be.an('array');
          done();
        });
    });
  });

  describe('GET /api/notes/:id', () => {
    it('should get a note by ID', (done) => {
      chai.request(app)
        .get(`/api/notes/${createdNoteId}`)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('data');
          expect(res.body.data).to.have.property('id', createdNoteId);
          done();
        });
    });

    it('should return 404 for non-existent note', (done) => {
      chai.request(app)
        .get('/api/notes/99999')
        .end((err, res) => {
          expect(res).to.have.status(404);
          expect(res.body).to.have.property('error');
          done();
        });
    });
  });

  describe('PUT /api/notes/:id', () => {
    it('should update a note', (done) => {
      const updatedNote = {
        title: 'Updated Test Note',
        content: 'This is updated content',
      };

      chai.request(app)
        .put(`/api/notes/${createdNoteId}`)
        .send(updatedNote)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('success', true);
          expect(res.body.data).to.have.property('title', 'Updated Test Note');
          done();
        });
    });

    it('should return 404 for non-existent note', (done) => {
      const updatedNote = {
        title: 'Updated Title',
        content: 'Updated content',
      };

      chai.request(app)
        .put('/api/notes/99999')
        .send(updatedNote)
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });
  });

  describe('DELETE /api/notes/:id', () => {
    it('should delete a note', (done) => {
      chai.request(app)
        .delete(`/api/notes/${createdNoteId}`)
        .end((err, res) => {
          expect(err).to.be.null;
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('success', true);
          expect(res.body).to.have.property('message');
          done();
        });
    });

    it('should return 404 for already deleted note', (done) => {
      chai.request(app)
        .delete(`/api/notes/${createdNoteId}`)
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });
  });
});
