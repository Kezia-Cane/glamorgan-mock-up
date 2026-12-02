$zipPath=WP_CONTENT_DIR.'/uploads/gh-redesign-assets.zip';
$dest=WP_CONTENT_DIR.'/uploads/';
if(!class_exists('ZipArchive')){return ['error'=>'ZipArchive is not available'];}
if(!file_exists($zipPath)){return ['error'=>'zip not found'];}
$za=new ZipArchive();
$opened=$za->open($zipPath);
if($opened!==true){return ['error'=>'could not open zip','code'=>$opened];}
$count=$za->numFiles;
$ok=$za->extractTo($dest);
$za->close();
$images=glob($dest.'gh-redesign/assets/images/*.webp');
$brand=glob($dest.'gh-redesign/assets/brand-elements/trimmed/*.webp');
return ['extracted_ok'=>$ok,'entries'=>$count,'images'=>count($images),'brand_elements'=>count($brand),'fonts'=>count(glob($dest.'gh-redesign/assets/fonts/*.ttf')),'graphics'=>count(glob($dest.'gh-redesign/assets/graphics/*.svg')),'uploads_url'=>wp_upload_dir()['baseurl'].'/gh-redesign'];
