import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../../features/auth/authSlice';
import { ROLES } from '../../constants/roles';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: ROLES.seeker,
    companyName: '',
    companyDescription: '',
    companyLocation: '',
    companyWebsite: ''
  });

  const isProvider = formData.role === ROLES.provider;

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role
    };

    if (isProvider) {
      payload.companyName = formData.companyName;
      payload.companyDescription = formData.companyDescription;
      payload.companyLocation = formData.companyLocation;
      payload.companyWebsite = formData.companyWebsite;
    }

    const result = await dispatch(registerUser(payload));

    if (registerUser.fulfilled.match(result)) {
      navigate('/login');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 py-8">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-semibold mb-6">Register</h2>

        <fieldset className="mb-4">
          <legend className="text-sm font-medium mb-2">I want to</legend>
          <div className="grid grid-cols-2 gap-3">
            <label
              className={`border rounded px-3 py-2 text-sm cursor-pointer ${
                !isProvider ? 'border-blue-600 bg-blue-50' : ''
              }`}
            >
              <input
                type="radio"
                name="role"
                value={ROLES.seeker}
                checked={!isProvider}
                onChange={handleChange}
                className="mr-2"
              />
              Find a job
            </label>
            <label
              className={`border rounded px-3 py-2 text-sm cursor-pointer ${
                isProvider ? 'border-blue-600 bg-blue-50' : ''
              }`}
            >
              <input
                type="radio"
                name="role"
                value={ROLES.provider}
                checked={isProvider}
                onChange={handleChange}
                className="mr-2"
              />
              Hire people
            </label>
          </div>
        </fieldset>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
          className="w-full border rounded px-3 py-2 mb-3"
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full border rounded px-3 py-2 mb-3"
        />
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          required
          className="w-full border rounded px-3 py-2 mb-4"
        />

        {isProvider && (
          <div className="border-t pt-4 mb-4">
            <h3 className="text-sm font-medium mb-3">Company details</h3>
            <input
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Company name"
              required
              className="w-full border rounded px-3 py-2 mb-3"
            />
            <textarea
              name="companyDescription"
              value={formData.companyDescription}
              onChange={handleChange}
              placeholder="Company description"
              rows={3}
              className="w-full border rounded px-3 py-2 mb-3"
            />
            <input
              name="companyLocation"
              value={formData.companyLocation}
              onChange={handleChange}
              placeholder="Company location"
              className="w-full border rounded px-3 py-2 mb-3"
            />
            <input
              name="companyWebsite"
              value={formData.companyWebsite}
              onChange={handleChange}
              placeholder="Company website"
              className="w-full border rounded px-3 py-2"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white rounded py-2 disabled:opacity-50"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>

        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

        <p className="text-sm mt-4">
          Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;