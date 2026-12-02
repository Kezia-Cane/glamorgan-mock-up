// Registers photos already unpacked in wp-content/uploads/gh-redesign as Media Library items (tagged so a re-run does not duplicate).
// The list below is a JSON array of {file, alt, title} supplied by the runner.
require_once ABSPATH.'wp-admin/includes/image.php';
require_once ABSPATH.'wp-admin/includes/file.php';
$list=json_decode('%LIST%',true);
$up=wp_upload_dir();
$base=$up['basedir'];
$out=[];
foreach($list as $item){
  $rel='gh-redesign/'.$item['file'];
  $abs=$base.'/'.$rel;
  if(!file_exists($abs)){$out[]=['file'=>$item['file'],'error'=>'missing file'];continue;}
  $existing=get_posts(['post_type'=>'attachment','post_status'=>'inherit','posts_per_page'=>1,'fields'=>'ids','meta_key'=>'_gh_redesign_src','meta_value'=>$item['file']]);
  if(!empty($existing)){
    $id=$existing[0];
    $out[]=['file'=>$item['file'],'id'=>$id,'url'=>wp_get_attachment_url($id),'reused'=>true];
    continue;
  }
  $att=['post_mime_type'=>'image/webp','post_title'=>$item['title'],'post_content'=>'','post_status'=>'inherit'];
  $id=wp_insert_attachment($att,$abs,0);
  if(is_wp_error($id)||!$id){$out[]=['file'=>$item['file'],'error'=>'insert failed'];continue;}
  $meta=wp_generate_attachment_metadata($id,$abs);
  if(!empty($meta)){wp_update_attachment_metadata($id,$meta);}
  update_post_meta($id,'_wp_attachment_image_alt',$item['alt']);
  update_post_meta($id,'_gh_redesign_src',$item['file']);
  $out[]=['file'=>$item['file'],'id'=>$id,'url'=>wp_get_attachment_url($id),'sizes'=>is_array($meta)&&isset($meta['sizes'])?array_keys($meta['sizes']):[]];
}
return $out;
