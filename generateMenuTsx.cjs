const fs = require('fs');

const menuData = JSON.parse(fs.readFileSync('menuData.json', 'utf8'));

// Fix image URLs
menuData.forEach(cat => {
  cat.items.forEach(item => {
    item.image = `https://almeezancaterers.netlify.app/${item.image}`;
  });
});

const tsxContent = `import { Link } from 'wouter';
import { Crown } from 'lucide-react';

export default function Menu() {
  const menuCategories = ${JSON.stringify(menuData, null, 4)};

  return (
    <div className="min-h-screen bg-[#f6f2e9] font-serif">
      {/* Page Header */}
      <div className="bg-[#655001] py-16">
        <div className="container text-center">
          <h1 className="text-6xl md:text-7xl text-[#ffda91] mb-4">
            Our Menu
          </h1>
          <p className="text-xl text-[#fae273]">
            A Taste of Perfection
          </p>
        </div>
      </div>

      {/* Menu Introduction */}
      <div className="container py-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg text-[#6a4d00] leading-relaxed">
            Our signature menu is crafted to deliver an exceptional balance of taste, quality, and presentation. Each dish is prepared using fresh ingredients and refined culinary techniques by experienced chefs. From the first bite to the final presentation, every detail is carefully perfected. This menu is designed to leave a lasting impression on your guests.
          </p>
          <div className="mt-8 flex justify-center">
            <a href="https://almeezancaterers.netlify.app/assets/amcmenu.pdf" download className="inline-flex items-center gap-2 bg-[#1f5c35] text-white px-6 py-3 rounded-md text-xl border-2 border-[#caa400] font-medium hover:bg-[#001709] transition-all">
              Download Menu PDF
            </a>
          </div>
        </div>

        {/* Menu Categories */}
        <div className="space-y-4">
          {menuCategories.map((category) => (
            <div key={category.id} id={category.id} className="pt-8">
              <div className="flex flex-col items-center mb-[30px] gap-[15px]">
                <p className="text-[#8a6a00] text-[45px] sm:text-[55px] md:text-[70px] text-center leading-tight">
                  {category.title}
                </p>
                <div className="flex items-center justify-center gap-[15px] w-full">
                  <span className="h-[3px] w-[150px] sm:w-[200px] md:w-[500px] bg-[#8B6B00]"></span>
                  <span className="text-[#8B6B00]"><Crown size={20} /></span>
                  <span className="h-[3px] w-[150px] sm:w-[200px] md:w-[500px] bg-[#8B6B00]"></span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[30px] md:gap-[40px] mx-[20px] sm:mx-[30px] md:mx-[50px] mb-[50px]">
                {category.items.map((item, index) => (
                  <div key={index} className="w-full">
                    <div className="w-full">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-[200px] md:h-[250px] w-full rounded-[20px] object-cover object-center"
                      />
                    </div>
                    <p className="mt-[15px] text-center text-[20px] sm:text-[25px] md:text-[30px] text-[#1f5c35]">
                      {item.name}
                    </p>
                    <hr className="h-[2px] bg-[#184f2c] border-none my-2" />
                    <div className="mt-[10px] text-center text-[13px] sm:text-[15px] md:text-[18px] text-[#184f2c]">
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-[#1f5c35] to-[#0f4f27] rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl mb-4">Custom Menu Available</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            We can customize our menu to suit your specific needs and preferences. Contact us for special requests and bulk orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <a className="inline-block bg-[#caa400] text-[#1f5c35] px-8 py-3 rounded-lg font-semibold hover:bg-[#ffda91] transition-all">
                Contact Us Now
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
\`;

fs.writeFileSync('client/src/pages/Menu.tsx', tsxContent);
console.log('Menu.tsx generated successfully.');
