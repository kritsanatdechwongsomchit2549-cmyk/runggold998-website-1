const fs = require('fs');
const path = './src/App.tsx';

let content = fs.readFileSync(path, 'utf8');

content = content.replace(/import imgProdCat1_1 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgProdCat1_1 from './assets/images/regenerated_image_1785494027997.png';");
content = content.replace(/import imgProdCat1_2 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgProdCat1_2 from './assets/images/regenerated_image_1785494033624.png';");
content = content.replace(/import imgProdCat1_3 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgProdCat1_3 from './assets/images/regenerated_image_1785494040065.png';");
content = content.replace(/import imgProdCat1_5 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgProdCat1_5 from './assets/images/regenerated_image_1785494043771.png';");
content = content.replace(/import imgProdCat2_1 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgProdCat2_1 from './assets/images/regenerated_image_1785494046698.png';");
content = content.replace(/import imgBlog1 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgBlog1 from './assets/images/regenerated_image_1785494051663.png';");
content = content.replace(/import imgBlog3 from '\.\/assets\/images\/regenerated_image_1777626030063\.jpg';/, "import imgBlog3 from './assets/images/regenerated_image_1785494056652.png';");

fs.writeFileSync(path, content, 'utf8');
