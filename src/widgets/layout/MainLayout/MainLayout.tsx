import React from 'react'
import {Header, Footer} from '../../../shared/ui/index'
import './MainLayout.scss'

interface MainLayoutProps {
  children: React.ReactNode
  headerLogo?: React.ReactNode
  headerTitle?: string
  footerSlogan?: string
  className?: string
}

export const MainLayout: React.FC<MainLayoutProps> = ({children, headerLogo, headerTitle = 'Логотип', footerSlogan = 'Слоган', className = ''}) => {
  return (
    <div className={`main-layout ${className}`}>
      <Header logo={headerLogo} title={headerTitle} />

      <main className="main-layout__content">
        <div className="main-layout__container">{children}</div>
      </main>

      <Footer slogan={footerSlogan} />
    </div>
  )
}
