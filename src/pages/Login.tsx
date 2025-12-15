import { ArrowRight, ClipboardCheck, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import BlurText from '../components/animation/BlurText';
import SplitText from '../components/animation/SplitText';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const navigate = useNavigate();
  const { signIn, user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signIn(email, password);
      toast.success('Selamat datang!');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Email atau password salah');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Link reset password sudah dikirim! (Demo)');
    setIsResettingPassword(false);
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-white">
      {/* Left Side - Branded Panel */}
      <div
        className={`flex-1 relative overflow-hidden transition-all duration-700 ease-out ${
          isResettingPassword ? 'bg-white' : 'bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800'
        }`}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Reset Password Form */}
        <div
          className={`absolute inset-0 flex items-center justify-center px-12 transition-all duration-700 ${
            isResettingPassword
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-full pointer-events-none'
          }`}
        >
          <div className="w-full max-w-md">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Reset Password</h1>
            <p className="text-gray-600 mb-8">Masukkan email untuk menerima instruksi reset</p>
            
            <form onSubmit={handlePasswordReset} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alamat Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan email anda"
                    className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500 transition-all"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                Kirim Instruksi Reset
              </button>
              <button
                type="button"
                onClick={() => setIsResettingPassword(false)}
                className="w-full text-indigo-600 font-medium hover:underline"
              >
                Kembali ke login
              </button>
            </form>
          </div>
        </div>

        {/* Brand Content */}
        <div
          className={`absolute inset-0 flex flex-col items-start justify-center px-12 lg:px-20 transition-all duration-700 ${
            isResettingPassword
              ? 'opacity-0 translate-x-full pointer-events-none'
              : 'opacity-100 translate-x-0'
          }`}
        >
          <div className="relative z-10 max-w-lg">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <ClipboardCheck className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <SplitText
              text="IA Management"
              className="text-5xl lg:text-6xl font-bold text-white mb-4"
              delay={80}
              duration={1}
            />
            
            <BlurText
              text="Internal Audit Management System"
              className="text-2xl lg:text-3xl font-semibold text-white/90 mb-4"
              delay={200}
              animateBy="words"
              direction="bottom"
              stepDuration={0.4}
            />
            
            <BlurText
              text="Sistem manajemen audit internal yang terintegrasi. Monitor kertas kerja, tracking kasus fraud, laporan audit regional, dan manajemen tim auditor dalam satu platform."
              className="text-base lg:text-lg text-white/80 leading-relaxed"
              delay={400}
              animateBy="words"
              direction="top"
              stepDuration={0.08}
            />

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['Kertas Kerja', 'Tracking Fraud', 'Laporan Audit', 'QA Management'].map((feature, i) => (
                <span
                  key={feature}
                  className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm text-white/90 border border-white/20 animate-fade-in"
                  style={{ animationDelay: `${600 + i * 100}ms` }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div
        className={`flex-1 flex items-center justify-center p-8 lg:p-12 transition-all duration-700 ${
          isResettingPassword ? 'bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800' : 'bg-white'
        }`}
      >
        <div
          className={`w-full max-w-md transition-all duration-700 ${
            isResettingPassword ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'
          }`}
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Selamat Datang</h1>
          <p className="text-gray-600 mb-8">Masukkan kredensial untuk mengakses dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@naeyanika.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-gray-900"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-gray-900"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm text-gray-600">Ingat saya</span>
              </label>
              <button
                type="button"
                onClick={() => setIsResettingPassword(true)}
                className="text-sm text-indigo-600 font-medium hover:underline"
              >
                Lupa password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Masuk
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
            <p className="text-sm font-medium text-gray-700 mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-sm text-gray-600">
              <p><strong>Super Admin:</strong> admin@naeyanika.com / admin123</p>
              <p><strong>Manager:</strong> manager@naeyanika.com / manager123</p>
              <p><strong>QA Officer:</strong> qa@naeyanika.com / qa123</p>
              <p><strong>Auditor:</strong> auditor@naeyanika.com / auditor123</p>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            Belum punya akun?{' '}
            <a href="#" className="text-indigo-600 font-medium hover:underline">
              Hubungi administrator
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
