import React from 'react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your Friends merch delivered faster than Ross can say "We were on a break!"'
    },
    {
      icon: '💯',
      title: 'Authentic Quality',
      description: 'High-quality materials that Monica would approve of - no compromises!'
    },
    {
      icon: '🔒',
      title: 'Secure Shopping',
      description: 'Your payment info is more secure than Chandler\'s jokes are funny'
    },
    {
      icon: '❤️',
      title: 'Fan Made',
      description: 'Created by Friends fans, for Friends fans - we get the references!'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-friends text-friends-purple mb-4">
            Why Shop With Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're here for you, just like the theme song says!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-friends-yellow hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-friends-purple mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;