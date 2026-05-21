package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.TuoguanxuqiuDao;
import com.cl.entity.TuoguanxuqiuEntity;
import com.cl.service.TuoguanxuqiuService;
import com.cl.entity.view.TuoguanxuqiuView;

@Service("tuoguanxuqiuService")
public class TuoguanxuqiuServiceImpl extends ServiceImpl<TuoguanxuqiuDao, TuoguanxuqiuEntity> implements TuoguanxuqiuService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<TuoguanxuqiuEntity> page = this.selectPage(
                new Query<TuoguanxuqiuEntity>(params).getPage(),
                new EntityWrapper<TuoguanxuqiuEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<TuoguanxuqiuEntity> wrapper) {
		  Page<TuoguanxuqiuView> page =new Query<TuoguanxuqiuView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<TuoguanxuqiuView> selectListView(Wrapper<TuoguanxuqiuEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public TuoguanxuqiuView selectView(Wrapper<TuoguanxuqiuEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
