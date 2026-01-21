import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Mail, Building, AlertCircle } from 'lucide-react';
import { employeeAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import './Employees.css';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to load employees');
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
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employee_id.trim()) {
      newErrors.employee_id = 'Employee ID is required';
    }

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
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
      await employeeAPI.create(formData);
      toast.success('Employee added successfully!');
      setIsModalOpen(false);
      setFormData({
        employee_id: '',
        full_name: '',
        email: '',
        department: '',
      });
      fetchEmployees();
    } catch (error) {
      console.error('Error creating employee:', error);
      const errorMessage = error.response?.data?.detail || 'Failed to add employee';
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedEmployee) return;

    try {
      await employeeAPI.delete(selectedEmployee.employee_id);
      toast.success('Employee deleted successfully!');
      setIsDeleteModalOpen(false);
      setSelectedEmployee(null);
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
      toast.error('Failed to delete employee');
    }
  };

  const openDeleteModal = (employee) => {
    setSelectedEmployee(employee);
    setIsDeleteModalOpen(true);
  };

  if (loading) {
    return <LoadingSpinner message="Loading employees..." />;
  }

  return (
    <div className="employees-page fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Employees</h1>
          <p className="page-subtitle">Manage your workforce</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {employees.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <AlertCircle size={40} />
          </div>
          <h3 className="empty-state-title">No employees found</h3>
          <p className="empty-state-description">
            Get started by adding your first employee to the system.
          </p>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Add Employee
          </button>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.employee_id}>
                    <td>
                      <span className="badge badge-info">{employee.employee_id}</span>
                    </td>
                    <td>
                      <strong>{employee.full_name}</strong>
                    </td>
                    <td>
                      <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
                        <Mail size={16} color="#6b7280" />
                        {employee.email}
                      </div>
                    </td>
                    <td>
                      <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '8px' }}>
                        <Building size={16} color="#6b7280" />
                        {employee.department}
                      </div>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-small"
                        onClick={() => openDeleteModal(employee)}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <p className="text-sm" style={{ color: '#6b7280' }}>
              Total: {employees.length} employee{employees.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}

      {/* Add Employee Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => !submitting && setIsModalOpen(false)}
        title="Add New Employee"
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
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? 'Adding...' : 'Add Employee'}
            </button>
          </>
        }
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">
              Employee ID <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              name="employee_id"
              className="form-input"
              placeholder="e.g., EMP001"
              value={formData.employee_id}
              onChange={handleInputChange}
              disabled={submitting}
            />
            {errors.employee_id && <p className="form-error">{errors.employee_id}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Full Name <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              name="full_name"
              className="form-input"
              placeholder="e.g., John Doe"
              value={formData.full_name}
              onChange={handleInputChange}
              disabled={submitting}
            />
            {errors.full_name && <p className="form-error">{errors.full_name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Email Address <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="e.g., john.doe@company.com"
              value={formData.email}
              onChange={handleInputChange}
              disabled={submitting}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">
              Department <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              name="department"
              className="form-input"
              placeholder="e.g., Engineering"
              value={formData.department}
              onChange={handleInputChange}
              disabled={submitting}
            />
            {errors.department && <p className="form-error">{errors.department}</p>}
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Employee"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </>
        }
      >
        <p>
          Are you sure you want to delete <strong>{selectedEmployee?.full_name}</strong>?
          This action cannot be undone and will also delete all attendance records for this
          employee.
        </p>
      </Modal>
    </div>
  );
}

export default Employees;
