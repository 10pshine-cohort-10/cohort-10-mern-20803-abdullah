import React, { useState } from 'react';
import { Form, InputGroup, Button, Collapse, Row, Col, Badge } from 'react-bootstrap';
import './SearchBar.css';

const SearchBar = ({ onSearch, onFilter, onClear }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleApplyFilters = () => {
    onFilter({
      dateFrom,
      dateTo,
      sortBy,
      sortOrder
    });
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setDateFrom('');
    setDateTo('');
    setSortBy('created_at');
    setSortOrder('DESC');
    setShowFilters(false);
    onClear();
  };

  const hasActiveFilters = searchTerm || dateFrom || dateTo || sortBy !== 'created_at' || sortOrder !== 'DESC';

  return (
    <div className="search-bar-container">
      <Row className="mb-3">
        <Col lg={8} md={12} className="mb-2 mb-lg-0">
          <InputGroup size="lg">
            <InputGroup.Prepend>
              <InputGroup.Text>
                <i className="fas fa-search"></i>
              </InputGroup.Text>
            </InputGroup.Prepend>
            <Form.Control
              type="text"
              placeholder="Search notes by title or content..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input-bootstrap"
            />
            {searchTerm && (
              <InputGroup.Append>
                <Button 
                  variant="outline-secondary"
                  onClick={() => {
                    setSearchTerm('');
                    onSearch('');
                  }}
                  aria-label="Clear search"
                >
                  <i className="fas fa-times"></i>
                </Button>
              </InputGroup.Append>
            )}
          </InputGroup>
        </Col>

        <Col lg={4} md={12} className="d-flex gap-2">
          <Button
            variant={showFilters ? 'primary' : 'outline-primary'}
            size="lg"
            onClick={() => setShowFilters(!showFilters)}
            className="flex-fill filter-toggle-button"
          >
            <i className="fas fa-filter mr-2"></i>
            Filters
            {hasActiveFilters && (
              <Badge variant="light" className="ml-2">
                Active
              </Badge>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="outline-danger"
              size="lg"
              onClick={handleClearFilters}
              className="clear-all-button"
            >
              <i className="fas fa-times-circle mr-2"></i>
              Clear All
            </Button>
          )}
        </Col>
      </Row>

      <Collapse in={showFilters}>
        <div className="filters-panel-bootstrap">
          <Row>
            <Col md={6} lg={3} className="mb-3">
              <Form.Group>
                <Form.Label>
                  <i className="fas fa-calendar-alt mr-2"></i>
                  From Date
                </Form.Label>
                <Form.Control
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6} lg={3} className="mb-3">
              <Form.Group>
                <Form.Label>
                  <i className="fas fa-calendar-alt mr-2"></i>
                  To Date
                </Form.Label>
                <Form.Control
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6} lg={3} className="mb-3">
              <Form.Group>
                <Form.Label>
                  <i className="fas fa-sort mr-2"></i>
                  Sort By
                </Form.Label>
                <Form.Control
                  as="select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="created_at">Date Created</option>
                  <option value="updated_at">Date Modified</option>
                  <option value="title">Title (A-Z)</option>
                </Form.Control>
              </Form.Group>
            </Col>

            <Col md={6} lg={3} className="mb-3">
              <Form.Group>
                <Form.Label>
                  <i className="fas fa-sort-amount-down mr-2"></i>
                  Order
                </Form.Label>
                <Form.Control
                  as="select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="DESC">Newest First</option>
                  <option value="ASC">Oldest First</option>
                </Form.Control>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col className="text-right">
              <Button
                variant="success"
                onClick={handleApplyFilters}
                className="apply-filters-button"
              >
                <i className="fas fa-check mr-2"></i>
                Apply Filters
              </Button>
            </Col>
          </Row>
        </div>
      </Collapse>
    </div>
  );
};

export default SearchBar;
