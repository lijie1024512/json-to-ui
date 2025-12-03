# LowCode Pro - AI Form Builder

> English | [中文](README.md)

An intelligent form builder based on Next.js, CopilotKit, and Formily that quickly creates and edits forms through natural language descriptions.

## ✨ Features

### 🤖 AI-Powered Form Generation
- **Smart Form Generation**: AI automatically generates complete Formily JsonSchema forms through natural language descriptions
- **Real-time Preview**: Instantly preview form changes
- **Field Management**: Add, delete, and modify form fields
- **Validation Rules**: Automatically generate form validation rules

### 🎨 Rich Component Support
- Based on **Formily** and **shadcn/ui** component libraries
- Supports various form components: input fields, selectors, date pickers, switches, etc.
- Supports custom styles and layouts

### 💬 AI Assistant Features
- Professional form design assistant specializing in Formily JsonSchema form design
- Supports Chinese conversation with friendly interaction experience
- Provides clear operation suggestions and practical solutions

## 🚀 Quick Start

### Requirements

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

### Environment Variables Configuration

Create a `.env.local` file in the project root directory and configure the following environment variables:

```env
# CopilotKit Configuration
NEXT_PUBLIC_COPILOTKIT_RUNTIME_URL=/api/copilotkit
NEXT_PUBLIC_COPILOT_API_KEY=your_copilot_api_key

# OpenAI Configuration (for AI features)
OPENAI_API_KEY=your_openai_api_key
OPENAI_BASE_URL=https://api.openai.com/v1
```

**Environment Variables Description:**

- `NEXT_PUBLIC_COPILOTKIT_RUNTIME_URL`: CopilotKit runtime endpoint, defaults to `/api/copilotkit`
- `NEXT_PUBLIC_COPILOT_API_KEY`: CopilotKit API Key (optional, if using CopilotKit Cloud)
- `OPENAI_API_KEY`: OpenAI API Key (required, for AI conversation features)
- `OPENAI_BASE_URL`: OpenAI API base URL (optional, defaults to official API, can be configured to custom endpoints like DeepSeek)

### Start Development Server

```bash
# Using pnpm (recommended)
pnpm dev

# Or using npm
npm run dev

# Or using yarn
yarn dev
```

After starting, open [http://localhost:3000](http://localhost:3000) in your browser to use the application.

### Build for Production

```bash
pnpm build
pnpm start
```

## 📁 Project Structure

```
lowcode-pro/
├── app/
│   ├── page.tsx              # Home page (form builder)
│   ├── layout.tsx            # Root layout (includes CopilotKit configuration)
│   ├── form-builder/         # Form builder components
│   └── api/
│       └── copilotkit/       # CopilotKit API routes
├── components/               # UI components
├── contexts/                # React Context
├── lib/                     # Utility functions and configuration
└── formily-schema-prompt-zh.md  # Formily Schema prompt documentation
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: shadcn/ui + Radix UI
- **Form Engine**: Formily 2.x
- **AI Integration**: CopilotKit
- **Styling**: Tailwind CSS
- **Code Editor**: CodeMirror
- **Language**: TypeScript

## 📖 Usage Guide

### Basic Operations

1. After opening the page, click the AI assistant icon on the right
2. Describe the form you want using natural language, for example:
   - "Create a user registration form"
   - "Add an email input field"
   - "Make the password field required"
   - "Delete the username field"

### Advanced Features

- **Custom Styles**: You can describe style requirements, such as "input field with blue border"
- **Complex Layouts**: Supports creating forms with multiple field combinations
- **Form Validation**: AI automatically generates appropriate validation rules

## 📝 Development Notes

- The project uses Next.js Turbopack for fast development
- Form Schema is based on Formily JsonSchema specification
- AI prompt configuration is in the `formily-schema-prompt-zh.md` file

## 🔗 Related Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Formily Documentation](https://formilyjs.org/)
- [CopilotKit Documentation](https://docs.copilotkit.ai/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## 📄 License

MIT

