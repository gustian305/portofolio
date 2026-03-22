import Header from './Header'

interface Props {
  children: React.ReactNode
}

const DashboardLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="p-6">
        <div className="bg-white rounded-2xl shadow p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout