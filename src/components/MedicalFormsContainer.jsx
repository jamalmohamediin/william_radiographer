import React from 'react';
import { useState } from 'react';
import FluoroscopyRequestForm from './forms/FluoroscopyRequestForm/FluoroscopyRequestForm';
import RadiographerInvoiceForm from './components/forms/RadiographerInvoiceForm/RadiographerInvoiceForm';

const MedicalFormsContainer = () => {
  const [currentTab, setCurrentTab] = useState('fluoroscopy');

  return (
    <div className="w-full max-w-md p-6 mx-auto bg-white rounded-lg shadow-lg">
      {/* Tab Navigation */}
      <ul className="flex justify-between mb-4">
        <li
          onClick={() => setCurrentTab('fluoroscopy')}
          className={currentTab === 'fluoroscopy' ? 'text-indigo-500 font-bold' : 'hover:text-indigo-500'}
        >
          Fluoroscopy Request Form
        </li>
        <li
          onClick={() => setCurrentTab('invoice')}
          className={currentTab === 'invoice' ? 'text-indigo-500 font-bold' : 'hover:text-indigo-500'}
        >
          Radiographer Invoice Form
        </li>
      </ul>

      {/* Tab Content */}
      {currentTab === 'fluoroscopy' && <FluoroscopyRequestForm />}
      {currentTab === 'invoice' && <RadiographerInvoiceForm />}
    </div>
  );
};

export default MedicalFormsContainer;