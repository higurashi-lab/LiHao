package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.TuoguanxuqiuEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TuoguanxuqiuView;


/**
 * 托管需求
 *
 * @author 
 * @email 
 * @date 2025-12-26
 */
public interface TuoguanxuqiuService extends IService<TuoguanxuqiuEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<TuoguanxuqiuView> selectListView(Wrapper<TuoguanxuqiuEntity> wrapper);
   	
   	TuoguanxuqiuView selectView(@Param("ew") Wrapper<TuoguanxuqiuEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<TuoguanxuqiuEntity> wrapper);
   	

}
