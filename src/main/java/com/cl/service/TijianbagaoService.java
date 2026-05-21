package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.TijianbagaoEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TijianbagaoView;


/**
 * 体检报告
 *
 * @author 
 * @email 
 * @date 2025-12-25 16:00:00
 */
public interface TijianbagaoService extends IService<TijianbagaoEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<TijianbagaoView> selectListView(Wrapper<TijianbagaoEntity> wrapper);
   	
   	TijianbagaoView selectView(@Param("ew") Wrapper<TijianbagaoEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<TijianbagaoEntity> wrapper);
   	

}

