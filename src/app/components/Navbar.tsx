'use client'
import Image from "next/image";
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '../contexts/LanguageContext'
import { useState } from 'react'

const navigation = [
  { name: 'home' as const, href: '/' },
  { name: 'about' as const, href: '/abuot' },
  { name: 'projects' as const, href: '/products' },
  { name: 'contact' as const, href: '/contact' },
]

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Navbar() {
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()
  const [isChangingLanguage, setIsChangingLanguage] = useState(false)

  const toggleLanguage = () => {
    setIsChangingLanguage(true)
    setLanguage(language === 'en' ? 'ar' : 'en')
    
    // إعادة تعيين حالة التحميل بعد فترة قصيرة
    setTimeout(() => {
      setIsChangingLanguage(false)
    }, 300)
  }

  return (
    <Disclosure as="nav" className="bg-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo - Left side */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg">
               <Image
                                       src="/images/logo.png"
                                       alt="logo"
                                       width={500}
                                       height={500}
                                       priority
                                       className="rounded-full"
                                   
                                       />
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">{t('alBayan')}</span>
            </Link>
          </div>

          {/* Navigation Links - Center (Desktop) */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={classNames(
                      isActive
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                      'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {t(item.name as keyof typeof translations.en)}
                  </Link>
                )
              })}
              
              {/* Language Toggle Button */}
              <button
                onClick={toggleLanguage}
                disabled={isChangingLanguage}
                className={`language-toggle rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isChangingLanguage 
                    ? 'bg-orange-100 text-orange-600 cursor-not-allowed' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:scale-105'
                }`}
              >
                {isChangingLanguage ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-orange-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {language === 'en' ? 'جاري التحميل...' : 'Loading...'}
                  </span>
                ) : (
                  language === 'en' ? 'العربية' : 'English'
                )}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
              <span className="sr-only">{t('openMainMenu')}</span>
              <Bars3Icon
                className="block h-6 w-6"
                aria-hidden="true"
              />
              <XMarkIcon
                className="hidden h-6 w-6"
                aria-hidden="true"
              />
            </DisclosureButton>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <DisclosurePanel className="md:hidden">
        <div className="space-y-1 px-2 pb-3 pt-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <DisclosureButton
                key={item.name}
                as={Link}
                href={item.href}
                className={classNames(
                  isActive
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                  'block rounded-md px-3 py-2 text-base font-medium transition-colors duration-200'
                )}
                aria-current={isActive ? 'page' : undefined}
              >
                {t(item.name as keyof typeof translations.en)}
              </DisclosureButton>
            )
          })}
          
          {/* Language Toggle Button for Mobile */}
          <DisclosureButton
            as="button"
            onClick={toggleLanguage}
            disabled={isChangingLanguage}
            className={`language-toggle block w-full text-left rounded-md px-3 py-2 text-base font-medium transition-all duration-200 ${
              isChangingLanguage 
                ? 'bg-orange-100 text-orange-600 cursor-not-allowed' 
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {isChangingLanguage ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-orange-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {language === 'en' ? 'جاري التحميل...' : 'Loading...'}
              </span>
            ) : (
              language === 'en' ? 'العربية' : 'English'
            )}
          </DisclosureButton>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
} 