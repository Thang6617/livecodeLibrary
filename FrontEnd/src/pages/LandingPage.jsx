import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Chào mừng đến với Thư Viện Số
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Hệ thống quản lý thư viện hiện đại, giúp bạn dễ dàng tìm kiếm, mượn và trả sách trực tuyến
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Đăng ký ngay
              </Link>
              <Link to="/login" className="bg-primary-500 hover:bg-primary-400 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Tính năng nổi bật</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Tìm kiếm sách dễ dàng</h3>
              <p className="text-gray-600">
                Tìm kiếm sách theo tên, tác giả hoặc thể loại một cách nhanh chóng và tiện lợi
              </p>
            </div>
            <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📖</div>
              <h3 className="text-xl font-semibold mb-2">Mượn sách trực tuyến</h3>
              <p className="text-gray-600">
                Đặt mượn sách ngay trên website, không cần đến thư viện để đăng ký
              </p>
            </div>
            <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Quản lý lịch sử</h3>
              <p className="text-gray-600">
                Theo dõi lịch sử mượn sách, hạn trả và gia hạn sách một cách dễ dàng
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Cách sử dụng</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-2">Đăng ký tài khoản</h3>
                <p className="text-gray-600">
                  Tạo tài khoản miễn phí chỉ với email và mật khẩu
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-2">Tìm và chọn sách</h3>
                <p className="text-gray-600">
                  Duyệt qua danh sách sách và chọn cuốn sách bạn muốn mượn
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-2">Mượn và đọc</h3>
                <p className="text-gray-600">
                  Đặt mượn sách và nhận thông báo khi sách sẵn sàng
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Sẵn sàng bắt đầu?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Đăng ký ngay để trải nghiệm hệ thống quản lý thư viện hiện đại
          </p>
          <Link 
            to="/register" 
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
          >
            Đăng ký miễn phí
          </Link>
        </div>
      </section>
    </div>
  )
}

export default LandingPage

