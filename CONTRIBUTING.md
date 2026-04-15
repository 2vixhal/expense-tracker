# Contributing to Expense Tracker

Thank you for your interest in contributing to Expense Tracker! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Prioritize the project's goals and user needs

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

1. **Clear title** - Brief description of the issue
2. **Steps to reproduce** - Detailed steps to recreate the bug
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Environment** - OS, browser, Node/Ruby versions
6. **Screenshots** - If applicable

### Suggesting Features

Feature requests are welcome! Please provide:

1. **Use case** - Why is this feature needed?
2. **Proposed solution** - How should it work?
3. **Alternatives** - Other approaches you've considered
4. **Additional context** - Mockups, examples, etc.

### Pull Requests

#### Before Starting

1. Check existing issues and PRs to avoid duplicates
2. For major changes, open an issue first to discuss
3. Fork the repository and create a feature branch

#### Development Workflow

1. **Clone and setup**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   npm install
   cd backend && bundle install
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Keep commits focused and atomic

4. **Write tests**
   - Add tests for new features
   - Ensure existing tests pass
   - Backend: `bundle exec rspec`
   - Frontend: `npm test`

5. **Update documentation**
   - Update README if needed
   - Add JSDoc/YARD comments
   - Update API documentation

6. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation only
   - `style:` - Formatting, missing semicolons, etc.
   - `refactor:` - Code restructuring
   - `test:` - Adding tests
   - `chore:` - Maintenance tasks

7. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   
   Then open a PR on GitHub with:
   - Clear description of changes
   - Link to related issues
   - Screenshots/GIFs for UI changes
   - Test results

#### Code Review Process

1. Maintainers will review your PR
2. Address any requested changes
3. Once approved, your PR will be merged
4. Your contribution will be credited!

## Development Guidelines

### Code Style

**JavaScript/React:**
- Use functional components with hooks
- Prefer const over let
- Use meaningful variable names
- Keep components small and focused
- Extract reusable logic into custom hooks

**Ruby/Rails:**
- Follow Ruby style guide
- Use descriptive method names
- Keep controllers thin, models fat
- Write self-documenting code
- Use ActiveRecord efficiently

### Testing

**Frontend (Vitest):**
```javascript
import { describe, it, expect } from 'vitest';

describe('Component', () => {
  it('should do something', () => {
    expect(true).toBe(true);
  });
});
```

**Backend (RSpec):**
```ruby
RSpec.describe Model do
  describe '#method' do
    it 'does something' do
      expect(subject.method).to eq(expected_value)
    end
  end
end
```

### File Organization

- Place new components in `src/components/`
- Add tests alongside code or in `__tests__/`
- Backend models in `app/models/`
- Backend controllers in `app/controllers/`
- Keep related files together

### Documentation

- Add JSDoc comments for complex functions
- Update README for new features
- Document API endpoints
- Include usage examples

## Getting Help

- **Issues** - Ask questions via GitHub issues
- **Discussions** - Use GitHub Discussions for general topics
- **Code Review** - Request feedback on draft PRs

## Recognition

Contributors will be:
- Listed in README acknowledgments
- Credited in release notes
- Thanked in commit messages

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making Expense Tracker better! 🎉
