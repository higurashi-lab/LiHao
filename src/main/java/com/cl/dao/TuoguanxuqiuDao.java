package com.cl.dao;

import com.cl.entity.TuoguanxuqiuEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.TuoguanxuqiuView;


/**
 * 托管需求
 * 
 * @author 
 * @email 
 * @date 2025-12-26
 */
public interface TuoguanxuqiuDao extends BaseMapper<TuoguanxuqiuEntity> {
	
	List<TuoguanxuqiuView> selectListView(@Param("ew") Wrapper<TuoguanxuqiuEntity> wrapper);

	List<TuoguanxuqiuView> selectListView(Pagination page,@Param("ew") Wrapper<TuoguanxuqiuEntity> wrapper);
	
	TuoguanxuqiuView selectView(@Param("ew") Wrapper<TuoguanxuqiuEntity> wrapper);
	

}
