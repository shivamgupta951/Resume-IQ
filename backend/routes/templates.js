import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Get all available templates
router.get('/', (req, res) => {
  try {
    const templatesDir = path.join(__dirname, '../public/templates');
    
    // Ensure directory exists
    if (!fs.existsSync(templatesDir)) {
      fs.mkdirSync(templatesDir, { recursive: true });
    }

    const files = fs.readdirSync(templatesDir);
    const templates = files
      .filter(f => f.endsWith('.docx') || f.endsWith('.pdf'))
      .map(f => ({
        id: f.split('-')[0],
        filename: f,
        url: `/api/templates/download/${f}`,
      }));

    res.json({ templates });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching templates', error: error.message });
  }
});

// Download template file
router.get('/download/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const templatesDir = path.join(__dirname, '../public/templates');
    const filePath = path.join(templatesDir, filename);

    // Security: ensure file is in templates directory
    if (!filePath.startsWith(templatesDir)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Template not found' });
    }

    // Download file
    res.download(filePath, filename, (err) => {
      if (err) {
        console.error('Download error:', err);
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error downloading template', error: error.message });
  }
});

// Get template preview (returns template info)
router.get('/preview/:templateId', (req, res) => {
  try {
    const { templateId } = req.params;
    
    const templateInfo = {
      1: {
        name: 'Modern Professional',
        description: 'Clean two-column layout with skills sidebar. Perfect for software engineers and tech roles.',
        sections: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Projects'],
        preview: {
          header: 'JOHN DOE',
          subtitle: 'Software Engineer | Full Stack Developer',
          sections: [
            { title: 'EXPERIENCE', items: ['Senior Developer at Tech Corp (2022-Present)'] },
            { title: 'SKILLS', items: ['JavaScript, React, Node.js, MongoDB', 'AWS, Docker, CI/CD'] },
            { title: 'EDUCATION', items: ['BS in Computer Science'] },
          ]
        }
      },
      2: {
        name: 'Executive Classic',
        description: 'Elegant single-column design for senior professionals and leadership roles.',
        sections: ['Contact', 'Profile', 'Experience', 'Education', 'Achievements'],
        preview: {
          header: 'EXECUTIVE PROFILE',
          subtitle: 'Senior Leadership & Strategic Direction',
          sections: [
            { title: 'PROFESSIONAL PROFILE', items: ['20+ years of leadership experience'] },
            { title: 'CAREER HIGHLIGHTS', items: ['Led teams of 100+', 'Increased revenue by 40%'] },
          ]
        }
      },
      3: {
        name: 'Creative Minimal',
        description: 'Bold header with minimal design for creative professionals and designers.',
        sections: ['Contact', 'About', 'Portfolio', 'Skills', 'Experience'],
        preview: {
          header: 'CREATIVE PORTFOLIO',
          subtitle: 'Design | Branding | UX',
          sections: [
            { title: 'FEATURED WORK', items: ['Brand Identity Project', 'Web Design System'] },
          ]
        }
      },
      4: {
        name: 'Data Science Pro',
        description: 'Structured layout highlighting technical skills, projects and quantified achievements.',
        sections: ['Contact', 'Summary', 'Skills', 'Experience', 'Projects', 'Education', 'Publications'],
        preview: {
          header: 'DATA SCIENTIST',
          subtitle: 'ML Engineer | Analytics Specialist',
          sections: [
            { title: 'TECHNICAL SKILLS', items: ['Python, R, SQL', 'TensorFlow, Scikit-learn'] },
            { title: 'ACHIEVEMENTS', items: ['Improved model accuracy by 35%'] },
          ]
        }
      },
      5: {
        name: 'Fresh Graduate',
        description: 'Education-first layout ideal for new graduates entering the job market.',
        sections: ['Contact', 'Objective', 'Education', 'Internships', 'Skills', 'Activities'],
        preview: {
          header: 'RECENT GRADUATE',
          subtitle: 'Seeking Entry-Level Software Engineer Role',
          sections: [
            { title: 'EDUCATION', items: ['BS Computer Science - University (2024)'] },
            { title: 'INTERNSHIPS', items: ['Web Developer Intern at TechCo (Summer 2023)'] },
          ]
        }
      },
      6: {
        name: 'Finance Expert',
        description: 'Professional layout tailored for finance, banking and accounting roles.',
        sections: ['Contact', 'Summary', 'Experience', 'Certifications', 'Education', 'Skills'],
        preview: {
          header: 'FINANCIAL PROFESSIONAL',
          subtitle: 'CPA | Investment Analysis | Risk Management',
          sections: [
            { title: 'CERTIFICATIONS', items: ['CPA', 'CFA Level II'] },
            { title: 'EXPERTISE', items: ['Financial Modeling', 'Risk Assessment', 'Portfolio Management'] },
          ]
        }
      },
    };

    const info = templateInfo[templateId];
    if (!info) {
      return res.status(404).json({ message: 'Template not found' });
    }

    res.json({ ...info, templateId });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching preview', error: error.message });
  }
});

export default router;
