import React, { useRef, useEffect } from 'react'

export default function App() {
  const fileRef = useRef(null)

  useEffect(() => {
    fileRef.current.focus()  
  }, [])

  return (
    <div>
      {/* Default File Input */}
      <div className="mb-3">
        <label htmlFor="formFile" className="form-label">Default file input example</label>
        <input 
          className="form-control" 
          type="file" 
          id="formFile" 
          ref={fileRef} 
        />
      </div>

      {/* Multiple Files Input */}
      <div className="mb-3">
        <label htmlFor="formFileMultiple" className="form-label">Multiple files input example</label>
        <input 
          className="form-control" 
          type="file" 
          id="formFileMultiple" 
          multiple 
        />
      </div>

      {/* Disabled File Input */}
      <div className="mb-3">
        <label htmlFor="formFileDisabled" className="form-label">Disabled file input example</label>
        <input 
          className="form-control" 
          type="file" 
          id="formFileDisabled" 
          disabled 
        />
      </div>

      {/* Small File Input */}
      <div className="mb-3">
        <label htmlFor="formFileSm" className="form-label">Small file input example</label>
        <input 
          className="form-control form-control-sm" 
          id="formFileSm" 
          type="file" 
        />
      </div>

      {/* Large File Input */}
      <div>
        <label htmlFor="formFileLg" className="form-label">Large file input example</label>
        <input 
          className="form-control form-control-lg" 
          id="formFileLg" 
          type="file" 
        />
      </div>
    </div>
  )
}
