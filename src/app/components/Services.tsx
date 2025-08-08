'use client'
import { WrenchScrewdriverIcon } from '@heroicons/react/24/outline'
import { BuildingOfficeIcon } from '@heroicons/react/24/outline';
import { CogIcon } from '@heroicons/react/16/solid';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();
  
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 px-4 mt-36">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            <span className="text-orange-600">{t('our')}</span> {t('services')}
          </h1>
          <p className="max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-relaxed">
            {t('servicesDescription')}
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          
          {/* Civil & Architectural Works */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <BuildingOfficeIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t('civilArchitecturalWorks')}</h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('structuralSafety')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('renovationModernization')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('riskAssessment')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* General Contracting for Buildings */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <WrenchScrewdriverIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t('generalContractingBuildings')}</h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('projectManagement')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('designConstruction')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('qualityControl')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Infrastructure Development */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8 md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-8 pb-4 border-b-2 border-orange-200">
              <CogIcon className="h-6 w-6 text-orange-500 mr-4" />
              <h4 className="text-lg font-bold text-gray-900">{t('infrastructureDevelopment')}</h4>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-4 border-l-4 border-orange-500 pl-6">
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('roadsBridges')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('utilitiesInstallation')}
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                    {t('drainageWorks')}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}