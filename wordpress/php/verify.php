// Read-only check. Returns the redesign drafts' state and fingerprints of the live pages and global settings.
$ids=[%IDS%];
$drafts=[];
foreach($ids as $id){
  $p=get_post($id);
  $data=json_decode((string)get_post_meta($id,'_elementor_data',true),true);
  $types=[];$sections=0;
  $stack=is_array($data)?$data:[];
  while($stack){$e=array_pop($stack);if(!is_array($e))continue;if(($e['elType']??'')==='widget'){$t=$e['widgetType']??'?';$types[$t]=($types[$t]??0)+1;}elseif(($e['elType']??'')==='section'){$sections++;}if(!empty($e['elements']))foreach($e['elements'] as $c)$stack[]=$c;}
  $drafts[]=['id'=>$id,'title'=>$p?$p->post_title:null,'status'=>$p?$p->post_status:null,'slug'=>$p?$p->post_name:null,'edit_mode'=>get_post_meta($id,'_elementor_edit_mode',true),'template'=>get_post_meta($id,'_wp_page_template',true),'sections'=>$sections,'widgets'=>$types,'scheduled'=>$p?($p->post_status==='future'):null,'rank_math_title'=>get_post_meta($id,'rank_math_title',true)];
}
$pub=[];
$q=new WP_Query(['post_type'=>'page','post_status'=>['publish','future','private','pending'],'posts_per_page'=>-1,'orderby'=>'ID','order'=>'ASC','no_found_rows'=>true]);
foreach($q->posts as $p){$pub[]=['id'=>$p->ID,'status'=>$p->post_status,'slug'=>$p->post_name,'modified'=>$p->post_modified,'title'=>$p->post_title];}
$menus=[];foreach(wp_get_nav_menus() as $m){$items=wp_get_nav_menu_items($m->term_id);$menus[]=['name'=>$m->name,'count'=>is_array($items)?count($items):0,'hash'=>md5(serialize(array_map(function($i){return [$i->ID,$i->url,$i->title,$i->menu_order];},(array)$items)))];}
$kit=(int)get_option('elementor_active_kit');
$lib=new WP_Query(['post_type'=>'elementor_library','post_status'=>'any','posts_per_page'=>-1,'no_found_rows'=>true]);
$tpl=[];foreach($lib->posts as $t){$tpl[]=[$t->ID,$t->post_status,$t->post_modified];}
return ['drafts'=>$drafts,'published'=>$pub,'front'=>get_option('page_on_front'),'show_on_front'=>get_option('show_on_front'),'permalinks'=>get_option('permalink_structure'),'theme'=>get_stylesheet(),
 'plugins_hash'=>md5(serialize(get_option('active_plugins'))),'plugins'=>count((array)get_option('active_plugins')),
 'astra_hash'=>md5(serialize(get_option('astra-settings'))),'kit'=>$kit,'kit_modified'=>$kit?get_post_field('post_modified',$kit):null,
 'elementor_container'=>get_option('elementor_experiment-container'),'menus'=>$menus,'templates_hash'=>md5(serialize($tpl)),'templates'=>count($tpl),
 'blog_public'=>get_option('blog_public'),'rank_math_titles_hash'=>md5(serialize(get_option('rank-math-options-titles')))];
