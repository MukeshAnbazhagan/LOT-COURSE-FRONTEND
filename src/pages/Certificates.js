import React, { useEffect, useState } from 'react';
import { FiAward, FiDownload, FiCheckCircle } from 'react-icons/fi';
import { certificatesAPI } from '../services/api';
import { formatDate } from '../utils/helpers';
import { toast } from 'react-toastify';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      const res = await certificatesAPI.getMyCertificates();
      setCertificates(res.data.data);
    } catch (error) {
      toast.error('Failed to load certificates');
    } finally {
      setLoading(false);
    }
  };

  const downloadCertificate = (cert) => {
    window.open(cert.certificate_url, '_blank');
  };

  return (
    <main className="pt-24 pb-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">My Certificates</h1>
          <p className="text-gray-600">Your earned course completion certificates</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading certificates...</p>
          </div>
        ) : certificates.length > 0 ? (
          <>
            <div className="bg-primary/10 border border-primary rounded-lg p-4 mb-8 flex items-center gap-3">
              <FiCheckCircle className="text-primary w-6 h-6 flex-shrink-0" />
              <p className="text-secondary">
                <span className="font-bold">{certificates.length}</span> certificate(s) earned
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-gradient-to-br from-primary/10 via-white to-orange-500/10 border-2 border-primary rounded-xl p-6 hover:shadow-xl transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <FiAward className="w-12 h-12 text-primary" />
                    <span className="text-xs bg-success text-white px-3 py-1 rounded-full font-semibold">
                      Verified
                    </span>
                  </div>

                  <h3 className="font-bold text-secondary text-xl mb-3 line-clamp-2">
                    {cert.course_title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="font-semibold">Certificate #:</span>
                      <span className="font-mono text-xs">{cert.certificate_number}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="font-semibold">Issued:</span>
                      <span>{formatDate(cert.issued_at)}</span>
                    </div>
                  </div>

                  {cert.course_image && (
                    <div
                      className="w-full h-24 rounded-lg mb-4 bg-gray-100"
                      style={{
                        backgroundImage: `url(${cert.course_image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => downloadCertificate(cert)}
                      className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-orange-600 transition flex items-center justify-center gap-2 font-semibold"
                    >
                      <FiDownload /> Download
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(cert.certificate_number);
                        toast.success('Certificate number copied!');
                      }}
                      className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary hover:text-primary transition"
                      title="Copy certificate number"
                    >
                      📋
                    </button>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <a
                      href={`/certificates/verify/${cert.certificate_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      <FiCheckCircle size={14} />
                      Verify Certificate
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <div className="max-w-md mx-auto">
              <FiAward className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-secondary mb-3">
                No certificates yet
              </h2>
              <p className="text-gray-600 mb-6">
                Complete courses to earn certificates and showcase your achievements!
              </p>
              <div className="space-y-3 text-sm text-gray-500 mb-6">
                <p>✓ Complete all course lectures</p>
                <p>✓ Pass all assessments</p>
                <p>✓ Generate your certificate</p>
              </div>
              <a
                href="/dashboard"
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                View My Courses
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Certificates;