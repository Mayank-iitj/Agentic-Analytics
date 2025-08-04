# Contributing to TableauNXT Dashboard

Thank you for your interest in contributing to the TableauNXT Dashboard! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or pnpm package manager
- Git for version control
- A code editor (VS Code recommended)

### Development Setup

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/tableaunxt-dashboard.git
   cd tableaunxt-dashboard
   ```
3. **Add the upstream remote**:
   ```bash
   git remote add upstream https://github.com/original-owner/tableaunxt-dashboard.git
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🔄 Development Workflow

### Creating a Feature Branch
```bash
git checkout main
git pull upstream main
git checkout -b feature/your-feature-name
```

### Making Changes
1. **Write clean, readable code** following the existing style
2. **Test your changes** thoroughly across different browsers
3. **Update documentation** if you're adding new features
4. **Follow the component structure** established in the project

### Committing Changes
We follow conventional commit messages:
```bash
git commit -m "feat: add new dashboard metric component"
git commit -m "fix: resolve chart rendering issue"
git commit -m "docs: update installation instructions"
```

### Submitting a Pull Request
1. **Push your branch** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
2. **Create a pull request** on GitHub
3. **Fill out the PR template** with detailed information
4. **Wait for review** and address any feedback

## 📝 Code Style Guidelines

### JavaScript/JSX
- Use **functional components** with hooks
- Follow **ES6+ syntax** and modern JavaScript practices
- Use **destructuring** for props and state
- Keep components **small and focused**
- Use **meaningful variable names**

### CSS/Styling
- Use **Tailwind CSS** classes for styling
- Follow **mobile-first** responsive design
- Maintain **consistent spacing** using Tailwind's scale
- Use **semantic color names** from the design system

### File Organization
- Keep **components modular** and reusable
- Use **clear file naming** conventions
- Group **related functionality** together
- Maintain **consistent import order**

## 🧪 Testing Guidelines

### Manual Testing
- Test on **multiple browsers** (Chrome, Firefox, Safari, Edge)
- Verify **responsive behavior** on different screen sizes
- Check **accessibility** with keyboard navigation
- Validate **performance** with browser dev tools

### Code Quality
- Run **ESLint** to check for code issues:
  ```bash
  npm run lint
  ```
- Ensure **no console errors** in the browser
- Verify **proper error handling** for edge cases

## 🎨 Design Guidelines

### UI Components
- Use **shadcn/ui components** when possible
- Maintain **visual consistency** with the existing design
- Follow **accessibility best practices**
- Ensure **proper contrast ratios**

### Color Scheme
- Stick to the **established color palette**
- Use **semantic colors** for different states
- Maintain **brand consistency** throughout

### Typography
- Follow the **established font hierarchy**
- Use **appropriate font sizes** for readability
- Maintain **consistent line heights**

## 📊 Adding New Features

### Dashboard Metrics
When adding new metrics:
1. **Define the metric structure** in the appropriate data file
2. **Create reusable components** for metric display
3. **Add proper icons** from Lucide React
4. **Include trend indicators** and change calculations
5. **Update documentation** with the new metric

### Chart Components
For new visualizations:
1. **Use Recharts** for consistency
2. **Make charts responsive** and accessible
3. **Add proper tooltips** and legends
4. **Include data formatting** utilities
5. **Test with various data sets**

### UI Components
When creating new components:
1. **Follow the existing component structure**
2. **Use TypeScript-style prop validation** in comments
3. **Include proper accessibility attributes**
4. **Add hover and focus states**
5. **Document component usage**

## 🐛 Bug Reports

### Before Reporting
- **Search existing issues** to avoid duplicates
- **Test in multiple browsers** to confirm the issue
- **Check the latest version** to see if it's already fixed

### Bug Report Template
```markdown
**Bug Description**
A clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What you expected to happen

**Screenshots**
If applicable, add screenshots

**Environment**
- Browser: [e.g., Chrome 91]
- OS: [e.g., macOS 11.4]
- Device: [e.g., Desktop, iPhone 12]
```

## 💡 Feature Requests

### Feature Request Template
```markdown
**Feature Description**
A clear description of the feature

**Use Case**
Why this feature would be useful

**Proposed Solution**
How you envision this working

**Alternatives**
Any alternative solutions considered

**Additional Context**
Any other relevant information
```

## 📚 Documentation

### Code Documentation
- **Comment complex logic** clearly
- **Document component props** and usage
- **Include examples** for new features
- **Update README** for significant changes

### API Documentation
- **Document data structures** used
- **Include example responses** for mock data
- **Explain integration points** for real data
- **Provide migration guides** for breaking changes

## 🔍 Code Review Process

### For Contributors
- **Respond promptly** to review feedback
- **Make requested changes** in separate commits
- **Ask questions** if feedback is unclear
- **Test thoroughly** after making changes

### Review Criteria
- **Code quality** and adherence to guidelines
- **Functionality** and bug-free operation
- **Performance** impact and optimization
- **Documentation** completeness and accuracy
- **Accessibility** and usability considerations

## 🏆 Recognition

### Contributors
All contributors will be:
- **Listed in the README** contributors section
- **Credited in release notes** for their contributions
- **Invited to join** the project's community channels

### Types of Contributions
We value all types of contributions:
- **Code contributions** (features, bug fixes)
- **Documentation improvements**
- **Design enhancements**
- **Testing and quality assurance**
- **Community support** and issue triage

## 📞 Getting Help

### Community Channels
- **GitHub Discussions**: For general questions and ideas
- **GitHub Issues**: For bug reports and feature requests
- **Pull Request Comments**: For code-specific discussions

### Maintainer Contact
- **Response Time**: We aim to respond within 48 hours
- **Availability**: Check the project's activity for current status
- **Escalation**: Tag maintainers for urgent issues

## 📋 Checklist for Contributors

Before submitting a pull request:

- [ ] **Code follows** the established style guidelines
- [ ] **Tests pass** and no new errors are introduced
- [ ] **Documentation** is updated for new features
- [ ] **Commit messages** follow conventional format
- [ ] **PR description** clearly explains the changes
- [ ] **Screenshots** are included for UI changes
- [ ] **Accessibility** has been considered and tested
- [ ] **Performance** impact has been evaluated

## 🎯 Project Goals

### Short-term Goals
- **Improve performance** and loading times
- **Enhance accessibility** compliance
- **Add comprehensive testing** suite
- **Expand documentation** and examples

### Long-term Vision
- **Real-time data integration** capabilities
- **Advanced analytics** and AI features
- **Mobile application** development
- **Enterprise-grade** scalability and security

Thank you for contributing to the TableauNXT Dashboard! Your efforts help make this project better for everyone. 🙏

