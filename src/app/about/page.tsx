export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">About ERAFITS</h1>

      <div className="space-y-8 text-gray-700">
        <p className="text-lg">
          ERAFITS is a premium fashion brand dedicated to providing high-quality, stylish clothing for the modern individual. Our vision is to create timeless pieces that blend comfort, elegance, and sustainability.
        </p>

        <p>
          Founded with a passion for fashion, ERAFITS focuses on delivering exceptional style that resonates with our customers' unique personalities. We believe in quality over quantity, ensuring every garment meets our rigorous standards.
        </p>

        <p>
          Our mission is to empower individuals to express themselves through fashion, offering a curated selection of shirts, t-shirts, jeans, and hoodies that cater to diverse tastes and preferences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <h3 className="font-semibold mb-2">Quality</h3>
            <p>We use only the finest materials and craftsmanship in every piece.</p>
          </div>

          <div className="text-center">
            <h3 className="font-semibold mb-2">Style</h3>
            <p>Timeless designs that never go out of fashion.</p>
          </div>

          <div className="text-center">
            <h3 className="font-semibold mb-2">Sustainability</h3>
            <p>Committed to eco-friendly practices and ethical production.</p>
          </div>
        </div>
      </div>
    </div>
  )
}