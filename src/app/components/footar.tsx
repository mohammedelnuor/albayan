'use client'
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footar(){
    const { t } = useLanguage();
    
    return(
        <>

        <footer className="bg-gray-900 text-white pt-16 pb-6 rounded-t-lg">
          <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        
            {/* Column 1: Company Info */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t('alBayanFoundation')}</h4>
              <p className="text-gray-400">{t('constructionDescription')}</p>
            </div>
        
            {/* Column 2: Products / Projects */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t('products')}</h4>
              <ul className="space-y-2">
                <li><Link href='products'  className="hover:text-orange-400 transition"> {t('hoardingWorks')}</Link> </li>
                  <li><Link href='products'  className="hover:text-orange-400 transition"> {t('hvacWorks')}</Link> </li>
                    <li><Link href='products'  className="hover:text-orange-400 transition"> {t('infrastructureSanitation')}</Link> </li>
                      <li><Link href='products'  className="hover:text-orange-400 transition"> {t('financialCenterProject')}</Link> </li>
                        <li><Link href='products'  className="hover:text-orange-400 transition"> {t('architecturalCivilWorks')}</Link> </li>
                
               
              </ul>
            </div>
        
            {/* Column 3: Email then Phone */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t('email')}</h4>
              <p>📧 {t('footerEmail')}</p>
              <div className="mt-4">
                <h4 className="text-orange-500 font-bold mb-2">{t('phone')}</h4>
                <ul className="space-y-1">
                  <li>📞 {t('phoneNumber1')}</li>
                  <li>📞 {t('phoneNumber2')}</li>
                  <li>📞 {t('phoneNumber3')}</li> 
                </ul>
              </div>
            </div>
        
            {/* Column 4: Info Navigation */}
            <div>
              <h4 className="text-orange-500 font-bold mb-3">{t('information')}</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="hover:text-orange-400 transition">{t('home')}</Link></li>
                <li><Link href="/products" className="hover:text-orange-400 transition">{t('projects')}</Link></li>
                <li><Link href="/abuot" className="hover:text-orange-400 transition">{t('about')}</Link></li>
                <li><Link href="/contact" className="hover:text-orange-400 transition">{t('contact')}</Link></li>
              </ul>
            </div>
          </div>
        
          {/* Bottom Row */}
          <div className="mt-10 text-center text-gray-400 text-sm">
            {t('copyright')}
          </div>
        </footer>
        
        </>
    )
}