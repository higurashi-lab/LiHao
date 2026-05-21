package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.TuoguandingdanEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TuoguandingdanView;


/**
 * 托管订单
 *
 * @author 
 * @email 
 * @date 2025-12-26
 */
public interface TuoguandingdanService extends IService<TuoguandingdanEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<TuoguandingdanView> selectListView(Wrapper<TuoguandingdanEntity> wrapper);
   	
   	TuoguandingdanView selectView(@Param("ew") Wrapper<TuoguandingdanEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<TuoguandingdanEntity> wrapper);
   	

}
