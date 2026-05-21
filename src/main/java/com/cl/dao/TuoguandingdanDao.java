package com.cl.dao;

import com.cl.entity.TuoguandingdanEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TuoguandingdanView;


/**
 * 托管订单
 * 
 * @author 
 * @email 
 * @date 2025-12-26
 */
public interface TuoguandingdanDao extends BaseMapper<TuoguandingdanEntity> {
	
	List<TuoguandingdanView> selectListView(@Param("ew") Wrapper<TuoguandingdanEntity> wrapper);

	List<TuoguandingdanView> selectListView(Pagination page,@Param("ew") Wrapper<TuoguandingdanEntity> wrapper);
	
	TuoguandingdanView selectView(@Param("ew") Wrapper<TuoguandingdanEntity> wrapper);
	

}
