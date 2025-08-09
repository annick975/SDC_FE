import { useState } from 'react'
import { Upload, Database, BarChart3, Settings, Download, CheckCircle, Circle } from 'lucide-react'

// Mock components for demonstration
const FileUpload = ({ onFileUpload, setLoading, setError }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-dashed border-indigo-300 hover:border-indigo-400 transition-all duration-300">
    <div className="text-center">
      <Upload className="mx-auto h-16 w-16 text-indigo-500 mb-4" />
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Upload Your Data</h3>
      <p className="text-gray-600 mb-6">Drag & drop your CSV, Excel, or JSON files here</p>
      <button 
        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        onClick={() => onFileUpload({ sample: 'data' })}
      >
        Choose Files
      </button>
      <p className="text-sm text-gray-500 mt-4">Supported formats: CSV, XLSX, JSON (Max 10MB)</p>
    </div>
  </div>
)

const DataPreview = ({ data, onProceed }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Data Preview</h3>
    <div className="bg-gray-50 rounded-xl p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600">Total Rows</div>
          <div className="text-2xl font-bold text-indigo-600">1,234</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600">Columns</div>
          <div className="text-2xl font-bold text-emerald-600">8</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="text-sm text-gray-600">Missing Values</div>
          <div className="text-2xl font-bold text-amber-600">23</div>
        </div>
      </div>
      <p className="text-gray-600 text-center">Sample data preview would appear here...</p>
    </div>
    <button 
      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      onClick={onProceed}
    >
      Proceed to Cleaning
    </button>
  </div>
)

const CleaningOptions = ({ data, onDataClean, setLoading, setError }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Data Cleaning Options</h3>
    <div className="space-y-4 mb-8">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
        <label className="flex items-center space-x-3">
          <input type="checkbox" className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500" />
          <span className="text-gray-800 font-medium">Remove duplicate rows</span>
        </label>
      </div>
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
        <label className="flex items-center space-x-3">
          <input type="checkbox" className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500" />
          <span className="text-gray-800 font-medium">Handle missing values</span>
        </label>
      </div>
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
        <label className="flex items-center space-x-3">
          <input type="checkbox" className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500" />
          <span className="text-gray-800 font-medium">Standardize data formats</span>
        </label>
      </div>
    </div>
    <button 
      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      onClick={() => onDataClean({ cleaned: 'data' })}
    >
      Apply Cleaning
    </button>
  </div>
)

const VisualizationPanel = ({ data, setLoading, setError }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Data Visualization</h3>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl border border-blue-200">
        <h4 className="font-semibold text-gray-800 mb-4">Chart Preview</h4>
        <div className="h-48 bg-white rounded-lg shadow-inner flex items-center justify-center border border-gray-200">
          <BarChart3 className="h-16 w-16 text-indigo-400" />
        </div>
      </div>
      <div className="space-y-4">
        <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
          Bar Chart
        </button>
        <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
          Line Chart
        </button>
        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
          Scatter Plot
        </button>
      </div>
    </div>
  </div>
)

const TransformationPanel = ({ data, setLoading, setError }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Data Transformation</h3>
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border border-amber-200">
        <h4 className="font-semibold text-gray-800 mb-4">Export Options</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white hover:bg-gray-50 border-2 border-amber-300 hover:border-amber-400 text-gray-800 px-4 py-3 rounded-lg font-medium transition-all duration-300">
            Export as CSV
          </button>
          <button className="bg-white hover:bg-gray-50 border-2 border-emerald-300 hover:border-emerald-400 text-gray-800 px-4 py-3 rounded-lg font-medium transition-all duration-300">
            Export as Excel
          </button>
          <button className="bg-white hover:bg-gray-50 border-2 border-blue-300 hover:border-blue-400 text-gray-800 px-4 py-3 rounded-lg font-medium transition-all duration-300">
            Export as JSON
          </button>
        </div>
      </div>
    </div>
  </div>
)

function App() {
  const [currentStep, setCurrentStep] = useState('upload')
  const [fileData, setFileData] = useState(null)
  const [cleanedData, setCleanedData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const steps = [
    { id: 'upload', label: 'Upload Data', icon: Upload, color: 'indigo' },
    { id: 'preview', label: 'Data Preview', icon: Database, color: 'blue' },
    { id: 'clean', label: 'Clean Data', icon: Settings, color: 'purple' },
    { id: 'visualize', label: 'Visualize', icon: BarChart3, color: 'emerald' },
    { id: 'transform', label: 'Transform', icon: Download, color: 'amber' }
  ]

  const handleFileUpload = (data) => {
    setFileData(data)
    setCurrentStep('preview')
    setError(null)
  }

  const handleDataClean = (cleanedData) => {
    setCleanedData(cleanedData)
    setCurrentStep('visualize')
  }

  const handleStepChange = (step) => {
    if (step === 'upload' || (fileData && step === 'preview') ||
      (cleanedData && ['visualize', 'transform'].includes(step))) {
      setCurrentStep(step)
    }
  }

  const getStepStatus = (stepId) => {
    if (currentStep === stepId) return 'active'
    if ((fileData && stepId === 'preview') ||
        (cleanedData && ['visualize', 'transform'].includes(stepId))) return 'completed'
    return 'pending'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-2xl shadow-lg">
                <Database className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Simple Data Cleaner
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Upload, clean, visualize, and transform your data with our intuitive platform
            </p>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between overflow-x-auto">
            {steps.map((step, index) => {
              const Icon = step.icon
              const status = getStepStatus(step.id)
              const isActive = status === 'active'
              const isCompleted = status === 'completed'
              const isClickable = status !== 'pending'

              return (
                <div key={step.id} className="flex items-center flex-shrink-0">
                  <button
                    className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                      isClickable ? 'cursor-pointer hover:bg-gray-50' : 'cursor-not-allowed opacity-50'
                    } ${isActive ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200' : ''}`}
                    onClick={() => handleStepChange(step.id)}
                    disabled={!isClickable}
                  >
                    <div className={`relative p-3 rounded-full mb-2 transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg scale-110' 
                        : isCompleted 
                          ? 'bg-emerald-500 shadow-md' 
                          : 'bg-gray-300'
                    }`}>
                      {isCompleted && !isActive ? (
                        <CheckCircle className="h-6 w-6 text-white" />
                      ) : (
                        <Icon className="h-6 w-6 text-white" />
                      )}
                    </div>
                    <span className={`text-sm font-medium transition-colors duration-300 ${
                      isActive ? 'text-indigo-700' : isCompleted ? 'text-emerald-700' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </span>
                  </button>
                  
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-4 rounded-full transition-colors duration-300 ${
                      isCompleted ? 'bg-emerald-300' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-8 bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-red-500 rounded-full p-2 mr-4">
                  <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <p className="text-red-800 font-medium">{error}</p>
              </div>
              <button 
                onClick={() => setError(null)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-500 border-t-transparent mx-auto mb-4"></div>
              <p className="text-xl font-semibold text-gray-800">Processing your data...</p>
              <p className="text-gray-600 mt-2">This may take a few moments</p>
            </div>
          </div>
        )}

        <div className="transition-all duration-500 ease-in-out">
          {currentStep === 'upload' && (
            <FileUpload
              onFileUpload={handleFileUpload}
              setLoading={setLoading}
              setError={setError}
            />
          )}

          {currentStep === 'preview' && fileData && (
            <DataPreview
              data={fileData}
              onProceed={() => setCurrentStep('clean')}
            />
          )}

          {currentStep === 'clean' && fileData && (
            <CleaningOptions
              data={fileData}
              onDataClean={handleDataClean}
              setLoading={setLoading}
              setError={setError}
            />
          )}

          {currentStep === 'visualize' && cleanedData && (
            <VisualizationPanel
              data={cleanedData}
              setLoading={setLoading}
              setError={setError}
            />
          )}

          {currentStep === 'transform' && cleanedData && (
            <TransformationPanel
              data={cleanedData}
              setLoading={setLoading}
              setError={setError}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-gray-600">
              &copy; 2024 Simple Data Cleaner. Built with React and FastAPI.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Empowering data professionals with intuitive tools
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App