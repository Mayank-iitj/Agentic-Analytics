# TableauNXT Dashboard

A sophisticated analytics dashboard inspired by the original TableauNXT website, featuring real-time data visualization, AI-powered insights, and modern web technologies.

## 🌟 Overview

TableauNXT Dashboard is an intelligent analytics platform that provides comprehensive monitoring and insights for harbor operations. Built with React and modern web technologies, it offers a professional-grade dashboard experience with real-time data updates, interactive visualizations, and AI-driven recommendations.

## ✨ Features

### 🎯 Core Functionality
- **Dual View Modes**: Switch between Executive and Operational views for different stakeholder needs
- **Real-time Updates**: Live data refresh with current timestamps
- **Interactive Charts**: Dynamic line charts with metric selection capabilities
- **AI Insights**: Priority-based recommendations with confidence scores
- **Anomaly Detection**: Real-time monitoring with severity classification
- **Data Quality Tracking**: Comprehensive issue management and resolution workflow

### 📊 Dashboard Components
- **Harbor Metrics**: Five key performance indicators with trend analysis
- **AI Harbor Trends**: Interactive charts with customizable metrics
- **System Monitoring**: Performance, engagement, and operational metrics
- **Quality Management**: Data quality scoring and issue tracking
- **Quick Actions**: One-click operational controls
- **Status Indicators**: Live system health and autonomous mode status

### 🎨 Design Features
- **Modern UI**: Clean, professional interface with blue gradient theme
- **Responsive Design**: Optimized for desktop and mobile devices
- **Interactive Elements**: Hover states, smooth transitions, and micro-interactions
- **Accessibility**: Proper contrast ratios and semantic HTML structure
- **Professional Styling**: Enterprise-grade visual design

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/tableaunxt-dashboard.git
   cd tableaunxt-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the dashboard

### Building for Production

```bash
npm run build
# or
pnpm run build
```

The built files will be available in the `dist` directory.

## 🏗️ Project Structure

```
tableaunxt-dashboard/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and static resources
│   ├── components/
│   │   └── ui/           # Reusable UI components (shadcn/ui)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── index.css         # Global styles
│   └── main.jsx          # Application entry point
├── components.json        # shadcn/ui configuration
├── package.json          # Project dependencies
├── vite.config.js        # Vite configuration
└── README.md             # Project documentation
```

## 🛠️ Technology Stack

### Frontend Framework
- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **JavaScript (JSX)**: Component development language

### UI Components & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality, accessible UI components
- **Lucide Icons**: Beautiful, customizable icons
- **Framer Motion**: Smooth animations and transitions

### Data Visualization
- **Recharts**: Composable charting library for React
- **Custom Charts**: Interactive line charts with real-time data

### Development Tools
- **ESLint**: Code linting and quality assurance
- **PostCSS**: CSS processing and optimization
- **Autoprefixer**: Automatic vendor prefixing

## 📱 Dashboard Views

### Executive View
The Executive View provides high-level metrics and insights for leadership:
- **Revenue Tracking**: Financial performance with trend indicators
- **User Engagement**: Platform usage and interaction metrics
- **System Performance**: Overall system health and reliability
- **Quality Scores**: Comprehensive quality assessments
- **Strategic Insights**: AI-powered recommendations for decision making

### Operational View
The Operational View offers detailed operational metrics for day-to-day management:
- **Real-time Monitoring**: Live operational data with frequent updates
- **Interactive Charts**: Customizable metric visualization
- **Issue Management**: Detailed data quality tracking with resolution workflows
- **Performance Analytics**: In-depth system performance analysis
- **Operational Actions**: Quick access to common operational tasks

## 🎨 Design System

### Color Palette
- **Primary Blue**: Deep blue gradient background (`from-blue-900 via-blue-800 to-blue-900`)
- **Accent Orange**: Orange highlights and call-to-action elements (`#F97316`)
- **Status Colors**: 
  - Green for positive trends and success states
  - Red for negative trends and critical issues
  - Yellow for warnings and medium priority items
  - Blue for informational content

### Typography
- **Font Family**: System font stack for optimal performance
- **Hierarchy**: Clear typographic hierarchy with appropriate sizing
- **Readability**: High contrast ratios for accessibility

### Layout
- **Grid System**: Responsive grid layout using CSS Grid and Flexbox
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Cards**: Rounded corner cards with subtle shadows and borders

## 🔧 Customization

### Adding New Metrics
To add new metrics to the dashboard:

1. **Update the metrics arrays** in `App.jsx`:
   ```javascript
   const executiveMetrics = [
     // Add new metric object
     {
       title: 'New Metric',
       value: '100%',
       change: 5.2,
       icon: YourIcon,
       trend: 'up'
     }
   ]
   ```

2. **Add corresponding icons** from Lucide React
3. **Update the chart data** if needed for visualization

### Modifying the Color Scheme
The color scheme can be customized in `App.css` by updating the CSS custom properties:

```css
:root {
  --primary: your-primary-color;
  --secondary: your-secondary-color;
  /* Add more custom properties */
}
```

### Adding New Views
To add additional dashboard views:

1. **Create new metric sets** for the view
2. **Add view switching logic** in the state management
3. **Update the view switcher** component
4. **Implement view-specific components** as needed

## 📊 Data Management

### Mock Data
The current implementation uses mock data for demonstration purposes. The data includes:
- **Metrics**: Simulated KPI values with realistic ranges
- **Chart Data**: Generated time-series data for visualization
- **Insights**: Predefined AI recommendations with confidence scores
- **Issues**: Sample data quality issues with resolution workflows

### Real Data Integration
To integrate with real data sources:

1. **Replace mock data** with API calls
2. **Implement data fetching hooks** for real-time updates
3. **Add error handling** for network requests
4. **Configure data refresh intervals** as needed

## 🔒 Security Considerations

### Data Protection
- **Client-side Only**: Current implementation is client-side only
- **No Sensitive Data**: Mock data contains no sensitive information
- **HTTPS Recommended**: Use HTTPS in production environments

### Best Practices
- **Input Validation**: Validate all user inputs
- **XSS Prevention**: Use React's built-in XSS protection
- **Dependency Updates**: Keep dependencies updated for security patches

## 🚀 Deployment

### Static Hosting
The dashboard can be deployed to any static hosting service:

1. **Build the project**: `npm run build`
2. **Deploy the `dist` folder** to your hosting service
3. **Configure routing** for single-page application support

### Recommended Platforms
- **Netlify**: Automatic deployments with Git integration
- **Vercel**: Optimized for React applications
- **GitHub Pages**: Free hosting for open source projects
- **AWS S3**: Scalable static website hosting

## 🤝 Contributing

We welcome contributions to improve the TableauNXT Dashboard! Here's how you can help:

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add your feature'`
5. Push to the branch: `git push origin feature/your-feature`
6. Submit a pull request

### Contribution Guidelines
- **Code Quality**: Follow the existing code style and conventions
- **Testing**: Test your changes across different browsers and devices
- **Documentation**: Update documentation for any new features
- **Commit Messages**: Use clear, descriptive commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Original Design**: Inspired by the TableauNXT website by Mayank
- **UI Components**: Built with shadcn/ui component library
- **Icons**: Lucide React icon library
- **Charts**: Recharts visualization library
- **Styling**: Tailwind CSS framework

## 📞 Support

If you encounter any issues or have questions:

1. **Check the documentation** for common solutions
2. **Search existing issues** on GitHub
3. **Create a new issue** with detailed information
4. **Join the discussion** in the project's community channels

## 🔮 Future Enhancements

### Planned Features
- **Real-time Data Integration**: Connect to live data sources
- **User Authentication**: Add user management and role-based access
- **Custom Dashboards**: Allow users to create personalized views
- **Export Functionality**: PDF and image export capabilities
- **Mobile App**: Native mobile application development
- **Advanced Analytics**: Machine learning integration for predictive insights

### Technical Improvements
- **Performance Optimization**: Code splitting and lazy loading
- **Accessibility Enhancements**: WCAG 2.1 AA compliance
- **Internationalization**: Multi-language support
- **Testing Suite**: Comprehensive unit and integration tests
- **API Documentation**: OpenAPI specification for backend integration

---

**Built with ❤️ by the development team**

For more information, visit our [project website](https://github.com/your-username/tableaunxt-dashboard) or contact us at [your-email@example.com](mailto:your-email@example.com).

