import { useEffect, useRef, useState } from 'react';
import { Pencil, Mail, GraduationCap, BookOpen } from 'lucide-react';
import { getProfile, updateProfile } from '../api/profileApi';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import ThemeToggle from '../components/common/ThemeToggle';
import '../styles/courses.css';
import '../styles/profile.css';

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || '?';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [values, setValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tick, setTick] = useState(0);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const nameRef = useRef(null);

  // GET: تحميل بيانات المستخدم
  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProfile();
        if (!ignore) {
          setProfile(data);
          setValues(data);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [tick]);

  // useRef: تركيز تلقائي على حقل الاسم أول ما نفتح وضع التعديل
  useEffect(() => {
    if (editing) nameRef.current?.focus();
  }, [editing]);

  // اختفاء رسالة النجاح بعد 3 ثواني
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Name is required';
    if (!values.email.trim()) next.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email';
    return next;
  };

  const startEdit = () => {
    setValues(profile);
    setErrors({});
    setNotice(null);
    setEditing(true);
  };

  const cancelEdit = () => {
    setValues(profile);
    setErrors({});
    setEditing(false);
  };

  // PUT: حفظ التعديلات
  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    try {
      setSaving(true);
      const updated = await updateProfile({
        name: values.name.trim(),
        email: values.email.trim(),
        university: values.university.trim(),
        major: values.major.trim(),
      });
      setProfile(updated);
      setValues(updated);
      setEditing(false);
      setNotice({ type: 'success', text: 'Profile updated successfully' });
    } catch (err) {
      setNotice({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader text="Loading profile..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => setTick((t) => t + 1)} />;

  return (
    <div>
      <div className="courses-header">
        <div>
          <h2>Profile & Settings</h2>
          <p className="courses-count">Manage your information and preferences</p>
        </div>
      </div>

      {notice && (
        <div className={`course-notice ${notice.type}`} role="status">
          {notice.text}
        </div>
      )}

      <div className="profile-grid">
        <section className="panel">
          <h3>Personal information</h3>

          {!editing ? (
            <>
              <div className="profile-head">
                <div className="profile-avatar">{getInitials(profile.name)}</div>
                <div>
                  <div className="profile-name">{profile.name}</div>
                  <div className="profile-sub">{profile.major}</div>
                </div>
              </div>

              <ul className="profile-info">
                <li><Mail size={16} /> {profile.email}</li>
                <li><GraduationCap size={16} /> {profile.university}</li>
                <li><BookOpen size={16} /> {profile.major}</li>
              </ul>

              <button className="course-btn" onClick={startEdit}>
                <Pencil size={15} /> Edit profile
              </button>
            </>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="course-field">
                <label htmlFor="profile-name">Full name</label>
                <input
                  id="profile-name"
                  name="name"
                  ref={nameRef}
                  value={values.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="course-field-error">{errors.name}</span>}
              </div>

              <div className="course-field">
                <label htmlFor="profile-email">Email</label>
                <input
                  id="profile-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="course-field-error">{errors.email}</span>}
              </div>

              <div className="course-field">
                <label htmlFor="profile-university">University</label>
                <input
                  id="profile-university"
                  name="university"
                  value={values.university}
                  onChange={handleChange}
                />
              </div>

              <div className="course-field">
                <label htmlFor="profile-major">Major</label>
                <input
                  id="profile-major"
                  name="major"
                  value={values.major}
                  onChange={handleChange}
                />
              </div>

              <div className="course-form-actions">
                <button type="button" className="course-btn" onClick={cancelEdit}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="course-btn course-btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            </form>
          )}
        </section>

        <section className="panel">
          <h3>Preferences</h3>
          <div className="profile-setting">
            <div>
              <div className="profile-setting-title">Theme</div>
              <div className="profile-sub">Your choice is saved on this device</div>
            </div>
            <ThemeToggle />
          </div>
        </section>
      </div>
    </div>
  );
}
