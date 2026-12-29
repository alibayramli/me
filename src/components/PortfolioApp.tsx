import type { ComponentProps } from 'react'
import App from '@/App'
import AppErrorBoundary from '@/components/AppErrorBoundary'

const PortfolioApp = (props: ComponentProps<typeof App>) => (
  <AppErrorBoundary>
    <App {...props} />
  </AppErrorBoundary>
)

export default PortfolioApp
