// Writes one redesign page's Elementor data into its existing DRAFT. Refuses anything that is not a gh-redesign draft.
$postId=%ID%;
$slug='%SLUG%';
$metaTitle='%TITLE%';
$metaDesc='%DESC%';
$file=WP_CONTENT_DIR.'/uploads/gh-redesign/elementor/'.$slug.'.json';
if(!file_exists($file)){return ['error'=>'elementor file missing: '.$slug];}
$post=get_post($postId);
if(!$post||$post->post_type!=='page'){return ['error'=>'not a page'];}
if($post->post_status!=='draft'){return ['error'=>'refusing: post is not a draft','status'=>$post->post_status];}
if(strpos($post->post_name,'gh-redesign')!==0){return ['error'=>'refusing: slug is not a gh-redesign draft','slug'=>$post->post_name];}
$doc=json_decode(file_get_contents($file),true);
if(!is_array($doc)||empty($doc['data'])){return ['error'=>'bad elementor json'];}
$json=wp_json_encode($doc['data']);
update_post_meta($postId,'_elementor_data',wp_slash($json));
update_post_meta($postId,'_elementor_edit_mode','builder');
update_post_meta($postId,'_elementor_template_type','wp-page');
update_post_meta($postId,'_wp_page_template','elementor_canvas');
if(defined('ELEMENTOR_VERSION')){update_post_meta($postId,'_elementor_version',ELEMENTOR_VERSION);}
delete_post_meta($postId,'_elementor_css');
delete_post_meta($postId,'_elementor_element_cache');
if($metaTitle!==''){update_post_meta($postId,'rank_math_title',$metaTitle);}
if($metaDesc!==''){update_post_meta($postId,'rank_math_description',$metaDesc);}
$check=json_decode(get_post_meta($postId,'_elementor_data',true),true);
return ['id'=>$postId,'status'=>get_post_status($postId),'slug'=>get_post_field('post_name',$postId),'bytes'=>strlen($json),'roundtrip_ok'=>is_array($check)&&!empty($check),'template'=>get_post_meta($postId,'_wp_page_template',true)];
