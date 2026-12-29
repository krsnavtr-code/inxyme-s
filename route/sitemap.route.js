import express from 'express';
import generateSitemap from '../utils/sitemapGenerator.js';

const router = express.Router();

router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.BASE_URL || 'https://www.inxyme.com';
    const sitemap = await generateSitemap(baseUrl);
    
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  } catch (error) {
    console.error('Error serving sitemap:', error);
    res.status(500).send('Error generating sitemap');
  }
});

router.post('/api/sitemap/regenerate', async (req, res) => {
  try {
    const baseUrl = process.env.BASE_URL || 'https://www.inxyme.com';
    const sitemap = await generateSitemap(baseUrl);
    const urlCount = (sitemap.match(/<url>/g) || []).length;

    res.status(200).json({
      success: true,
      message: 'Sitemap regenerated successfully',
      urlCount,
      xml: sitemap,
    });
  } catch (error) {
    console.error('Error regenerating sitemap:', error);
    res.status(500).json({
      success: false,
      message: 'Error regenerating sitemap',
    });
  }
});

export default router;
