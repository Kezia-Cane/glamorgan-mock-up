// Gives every (photo, alt text) pair used by the redesign its own Media Library item, because Elementor's Image widget
// always prints the library alt. A variant reuses the same uploaded file (no copy) and is tagged _gh_redesign_alt.
// Only attachments tagged _gh_redesign_src (imported for the redesign) are read or written.
$list=json_decode('%LIST%',true);
$out=[];
foreach($list as $item){
  $file=$item['file'];$alt=$item['alt'];
  $all=get_posts(['post_type'=>'attachment','post_status'=>'inherit','posts_per_page'=>-1,'fields'=>'ids','meta_key'=>'_gh_redesign_src','meta_value'=>$file,'orderby'=>'ID','order'=>'ASC']);
  if(empty($all)){$out[]=['file'=>$file,'alt'=>$alt,'error'=>'no base attachment'];continue;}
  $hit=0;
  foreach($all as $id){if(get_post_meta($id,'_wp_attachment_image_alt',true)===$alt){$hit=$id;break;}}
  if(!$hit){
    $base=$all[0];
    $att=['post_mime_type'=>get_post_mime_type($base),'post_title'=>get_the_title($base).' (alt variant)','post_content'=>'','post_status'=>'inherit'];
    $abs=get_attached_file($base);
    $hit=wp_insert_attachment($att,$abs,0);
    if(is_wp_error($hit)||!$hit){$out[]=['file'=>$file,'alt'=>$alt,'error'=>'insert failed'];continue;}
    $meta=wp_get_attachment_metadata($base);
    if(!empty($meta))wp_update_attachment_metadata($hit,$meta);
    update_post_meta($hit,'_wp_attachment_image_alt',$alt);
    update_post_meta($hit,'_gh_redesign_src',$file);
    update_post_meta($hit,'_gh_redesign_alt','1');
    $created=true;
  }else $created=false;
  $out[]=['file'=>$file,'alt'=>$alt,'id'=>$hit,'url'=>wp_get_attachment_url($hit),'created'=>$created];
}
return $out;
