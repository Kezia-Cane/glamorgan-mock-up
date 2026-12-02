// Creates the redesign drafts that do not exist yet (Draft status, unique temporary slugs). Existing drafts are left alone.
$wanted=[
  ['slug'=>'gh-redesign-about-us','title'=>"GH Redesign Draft \u{2014} About Us"],
  ['slug'=>'gh-redesign-careers','title'=>"GH Redesign Draft \u{2014} Careers"],
  ['slug'=>'gh-redesign-financing','title'=>"GH Redesign Draft \u{2014} Financing"],
  ['slug'=>'gh-redesign-privacy-policy','title'=>"GH Redesign Draft \u{2014} Privacy Policy"],
  ['slug'=>'gh-redesign-accessibility-statement','title'=>"GH Redesign Draft \u{2014} Accessibility Statement"],
  ['slug'=>'gh-redesign-terms-of-service','title'=>"GH Redesign Draft \u{2014} Terms of Service"],
  ['slug'=>'gh-redesign-sitemap','title'=>"GH Redesign Draft \u{2014} Sitemap"],
];
$out=[];
foreach($wanted as $w){
  $found=get_posts(['post_type'=>'page','post_status'=>['publish','draft','pending','private','future'],'name'=>$w['slug'],'posts_per_page'=>1,'fields'=>'ids']);
  if(!empty($found)){$out[]=['slug'=>$w['slug'],'id'=>$found[0],'created'=>false,'status'=>get_post_status($found[0])];continue;}
  $id=wp_insert_post(['post_type'=>'page','post_status'=>'draft','post_title'=>$w['title'],'post_name'=>$w['slug'],'post_content'=>'','post_author'=>get_current_user_id()],true);
  if(is_wp_error($id)){$out[]=['slug'=>$w['slug'],'error'=>$id->get_error_message()];continue;}
  update_post_meta($id,'_elementor_edit_mode','builder');
  update_post_meta($id,'_wp_page_template','elementor_canvas');
  $out[]=['slug'=>$w['slug'],'id'=>$id,'created'=>true,'status'=>get_post_status($id),'actual_slug'=>get_post_field('post_name',$id)];
}
return $out;
