import React, { useState, useEffect } from 'react';
import { Plus, Filter, AlertCircle, Calendar as CalendarIcon, User } from 'lucide-react';
import { attendanceAPI, employeeAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import './Attendance.css';

function Attendance() {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [filters, setFilters] = useState({
    employee_id: '',
    date: '',
    start_date: '',
    end_date: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [attendanceRes, employeesRes] = await Promise.all([
        attendanceAPI.getAll(),
        employeeAPI.getAll(),
      ]);
      setAttendanceRecords(attendanceRes.data);
      setEmployees(employeesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employee_id) {
      newErrors.employee_id = 'Please select an employee';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate > today) {
        newErrors.date = 'Cannot mark attendance for future dates';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      await attendanceAPI.create(formData);
      toast.success('Attendance marked successfully!');
      setIsModalOpen(false);
      setFormData({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present',
      });
      fetchData();
    } catch (error) {
      console.error('Error marking attendance:', error);
      const errorMessage = error.response?.data?.detail || 'Failed to mark attendance';
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.employee_id) params.employee_id = filters.employee_id;
      
      if (filters.date) params.on_date = filters.date;
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;

      
    //   console.log('Applying attendance filters, params=', params);

      const response = await attendanceAPI.getAll(params);
      setAttendanceRecords(response.data);
      toast.success('Filters applied successfully');
      setShowFilters(false);
    } catch (error) {
      console.error('Error applying filters:', error);
      toast.error('Failed to apply filters');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      employee_id: '',
      date: '',
      start_date: '',
      end_date: '',
    });
    fetchData();
    setShowFilters(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading attendance records..." />;
  }

  return (
    <div className="attendance-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">Track and manage employee attendance</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            className="btn btn-secondary"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} />
            Filters
          </button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Mark Attendance
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="card mb-3">
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: 600 }}>
            Filter Attendance Records
          </h3>
          <div className="filter-grid">
            <div className="form-group">
              <label className="form-label">Employee</label>
              <select
                name="employee_id"
                className="form-select"
                value={filters.employee_id}
                onChange={handleFilterChange}
              >
                <option value="">All Employees</option>
                {employees.map((emp) => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.full_name} ({emp.employee_id})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Specific Date</label>
              <input
                type="date"
                name="date"
                className="form-input"
                value={filters.date}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                name="start_date"
                className="form-input"
                value={filters.start_date}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="date"
                name="end_date"
                className="form-input"
                value={filters.end_date}
                onChange={handleFilterChange}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button className="btn btn-primary" onClick={applyFilters}>
              Apply Filters
            </button>
            <button className="btn btn-secondary" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {attendanceRecords.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <AlertCircle size={40} />
          </div>
          <h3 className="empty-state-title">No attendance records found</h3>
          <p className="empty-state-description">
            {employees.length === 0
              ? 'Please add employees first before marking attendance.'
              : 'Start marking attendance for your employees.'}
          </p>
          {employees.length > 0 && (
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} />
              Mark Attendance
            </button>
          )}
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Employee ID</th>
                  <th>Employee Name</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
                        <CalendarIcon size={16} color="#6b7280" />
                        {formatDate(record.date)}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-info">{record.employee_id}</span>
                    </td>
                    <td>
                      <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
                        <User size={16} color="#6b7280" />
                        <strong>{record.employee_name || 'N/A'}</strong>
                      </div>
                    </td>
                    <td>{record.employee_department || 'N/A'}</td>
                    <td>
                      <span
                        className={`badge ${
                          record.status === 'Present' ? 'badge-success' : 'badge-danger'
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <p className="text-sm" style={{ color: '#6b7280' }}>
              Total: {attendanceRecords.length} record{attendanceRecords.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}

      {/* Mark Attendance Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !submitting && setIsModalOpen(false)}
        title="Mark Attendance"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setIsModalOpen(false)}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={submitting || employees.length === 0}
            >
              {submitting ? 'Marking...' : 'Mark Attendance'}
            </button>
          </>
        }
      >
        {employees.length === 0 ? (
          <div className="text-center" style={{ padding: '20px' }}>
            <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '16px' }} />
            <p style={{ color: '#6b7280' }}>
              No employees available. Please add employees first.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">
                Employee <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                name="employee_id"
                className="form-select"
                value={formData.employee_id}
                onChange={handleInputChange}
                disabled={submitting}
              >
                <option value="">Select an employee</option>
                {employees.map((emp) => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.full_name} ({emp.employee_id}) - {emp.department}
                  </option>
                ))}
              </select>
              {errors.employee_id && <p className="form-error">{errors.employee_id}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Date <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="date"
                name="date"
                className="form-input"
                value={formData.date}
                onChange={handleInputChange}
                max={new Date().toISOString().split('T')[0]}
                disabled={submitting}
              />
              {errors.date && <p className="form-error">{errors.date}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Status <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleInputChange}
                disabled={submitting}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

export default Attendance;
