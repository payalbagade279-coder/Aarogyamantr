import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, Upload, FileText, Image, File, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const REPORT_ANALYSIS = {
  default: {
    summary: 'Your report has been received. Here is a simplified summary for your understanding:',
    points: [
      'Please ensure all parameters are within the reference ranges mentioned on your report.',
      'Values marked with (*) or (H)/(L) may need medical attention.',
      'Consult your doctor for personalized interpretation and next steps.',
    ],
  },
  cbc: {
    summary: 'Blood Count Report Summary:',
    points: [
      'Hb (Hemoglobin): Carries oxygen. Low values may indicate anemia.',
      'WBC: Fights infections. High may suggest infection; low may affect immunity.',
      'Platelets: Help in clotting. Abnormal values need doctor consultation.',
    ],
  },
  sugar: {
    summary: 'Blood Sugar Report Summary:',
    points: [
      'Fasting: Should be 70–100 mg/dL. Higher may indicate prediabetes/diabetes.',
      'Post meal: Should be under 140 mg/dL.',
      'HbA1c: Shows 3-month average. Above 6.5% may indicate diabetes.',
    ],
  },
  lipid: {
    summary: 'Cholesterol/Lipid Report Summary:',
    points: [
      'Total cholesterol: Preferably under 200 mg/dL.',
      'LDL (bad): Keep low. HDL (good): Keep high.',
      'Triglycerides: High levels may need lifestyle changes.',
    ],
  },
};

function getAnalysisType(filename) {
  const f = filename.toLowerCase();
  if (f.includes('cbc') || f.includes('blood') || f.includes('hemogram')) return 'cbc';
  if (f.includes('sugar') || f.includes('glucose') || f.includes('diabetes') || f.includes('hba1c')) return 'sugar';
  if (f.includes('lipid') || f.includes('cholesterol') || f.includes('triglyceride')) return 'lipid';
  return 'default';
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function ReportAnalyzer() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const processFile = (f) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(f);
    setResult(null);
    if (f && f.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(f));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer?.files?.[0];
    if (f && (f.type === 'application/pdf' || f.type.startsWith('image/'))) processFile(f);
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
  };

  const handleRemove = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    document.getElementById('report-upload').value = '';
  };

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    setTimeout(() => {
      const type = getAnalysisType(file.name);
      const analysis = REPORT_ANALYSIS[type] || REPORT_ANALYSIS.default;
      setResult({
        summary: analysis.summary,
        points: analysis.points,
        note: t('disclaimer'),
      });
      setAnalyzing(false);
    }, 1200);
  };

  const isImage = file && file.type.startsWith('image/');

  return (
    <div className="page-with-nav">
      <Navbar />
      <div className="page-content">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} /> {t('back')}
        </button>

        <h1 className="page-title">{t('patientReports')}</h1>
        <p className="page-desc">{t('uploadReport')}</p>

        {!file ? (
          <div
            className={`upload-area ${dragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} id="report-upload" hidden />
            <label htmlFor="report-upload" className="upload-label">
              <Upload size={48} />
              <p>{t('dragDrop')}</p>
              <span>{t('fileFormats')}</span>
            </label>
          </div>
        ) : (
          <div className="report-preview-card">
            <div className="report-preview-header">
              <h3>{t('uploadedFile')}</h3>
              <button className="btn-remove" onClick={handleRemove} title="Remove file">
                <X size={20} />
              </button>
            </div>
            {isImage && previewUrl ? (
              <div className="report-image-preview">
                <img src={previewUrl} alt="Report preview" />
              </div>
            ) : (
              <div className="report-file-preview">
                <File size={48} />
                <p className="file-type-note">{t('pdfPreviewNote')}</p>
              </div>
            )}
            <div className="report-file-info">
              <div className="file-info-row">
                <FileText size={18} />
                <span>{file.name}</span>
              </div>
              <div className="file-info-row">
                <span>{formatFileSize(file.size)}</span>
                <span className="file-type">{file.type}</span>
              </div>
            </div>
            <button
              className="btn-primary btn-analyze-report"
              onClick={handleAnalyze}
              disabled={analyzing}
            >
              {analyzing ? t('analyzing') : t('analyzeReport')}
            </button>
          </div>
        )}

        {result && (
          <div className="report-result">
            <h3>{t('simplifiedSummary')}</h3>
            <p>{result.summary}</p>
            <ul>
              {result.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <p className="disclaimer">{result.note}</p>
          </div>
        )}
      </div>
    </div>
  );
}
