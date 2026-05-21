package com.cl.dao;

import com.cl.entity.TijianbagaoEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TijianbagaoView;


/**
 * 体检报告
 * 
 * @author 
 * @email 
 * @date 2025-12-25 16:00:00
 */
public interface TijianbagaoDao extends BaseMapper<TijianbagaoEntity> {
	
	List<TijianbagaoView> selectListView(@Param("ew") Wrapper<TijianbagaoEntity> wrapper);

	List<TijianbagaoView> selectListView(Pagination page,@Param("ew") Wrapper<TijianbagaoEntity> wrapper);
	
	TijianbagaoView selectView(@Param("ew") Wrapper<TijianbagaoEntity> wrapper);
	

}
