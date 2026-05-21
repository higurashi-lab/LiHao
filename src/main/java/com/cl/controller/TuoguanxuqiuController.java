package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.TuoguanxuqiuEntity;
import com.cl.entity.view.TuoguanxuqiuView;

import com.cl.service.TuoguanxuqiuService;
import com.cl.service.TokenService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;
import com.cl.utils.CommonUtil;
import java.io.IOException;

/**
 * 托管需求
 * 后端接口
 * @author
 * @email
 * @date 2025-12-26
 */
@RestController
@RequestMapping("/tuoguanxuqiu")
public class TuoguanxuqiuController {
    @Autowired
    private TuoguanxuqiuService tuoguanxuqiuService;



    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,TuoguanxuqiuEntity tuoguanxuqiu,
                  HttpServletRequest request){
        EntityWrapper<TuoguanxuqiuEntity> ew = new EntityWrapper<TuoguanxuqiuEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己的托管需求
        if("yonghu".equals(tableName) && userId != null) {
            ew.eq("yonghu_id", userId);
        }

        PageUtils page = tuoguanxuqiuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tuoguanxuqiu), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,TuoguanxuqiuEntity tuoguanxuqiu,
                  HttpServletRequest request){
        EntityWrapper<TuoguanxuqiuEntity> ew = new EntityWrapper<TuoguanxuqiuEntity>();

        PageUtils page = tuoguanxuqiuService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tuoguanxuqiu), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( TuoguanxuqiuEntity tuoguanxuqiu){
        EntityWrapper<TuoguanxuqiuEntity> ew = new EntityWrapper<TuoguanxuqiuEntity>();
        ew.allEq(MPUtil.allEQMapPre( tuoguanxuqiu, "tuoguanxuqiu"));
        return R.ok().put("data", tuoguanxuqiuService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(TuoguanxuqiuEntity tuoguanxuqiu){
        EntityWrapper< TuoguanxuqiuEntity> ew = new EntityWrapper< TuoguanxuqiuEntity>();
        ew.allEq(MPUtil.allEQMapPre( tuoguanxuqiu, "tuoguanxuqiu"));
        TuoguanxuqiuView tuoguanxuqiuView =  tuoguanxuqiuService.selectView(ew);
        return R.ok("查询托管需求成功").put("data", tuoguanxuqiuView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id, HttpServletRequest request){
        TuoguanxuqiuEntity tuoguanxuqiu = tuoguanxuqiuService.selectById(id);

        // 权限验证：普通用户只能查看自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tuoguanxuqiu != null && !userId.equals(tuoguanxuqiu.getYonghuId())) {
                return R.error("无权查看他人的托管需求");
            }
        }

        tuoguanxuqiu = tuoguanxuqiuService.selectView(new EntityWrapper<TuoguanxuqiuEntity>().eq("id", id));
        return R.ok().put("data", tuoguanxuqiu);
    }

    /**
     * 前端详情
     */
    @IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id, HttpServletRequest request){
        TuoguanxuqiuEntity tuoguanxuqiu = tuoguanxuqiuService.selectById(id);
        tuoguanxuqiu = tuoguanxuqiuService.selectView(new EntityWrapper<TuoguanxuqiuEntity>().eq("id", id));
        return R.ok().put("data", tuoguanxuqiu);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody TuoguanxuqiuEntity tuoguanxuqiu, HttpServletRequest request){
        tuoguanxuqiu.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 自动设置当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        if(userId != null) {
            tuoguanxuqiu.setYonghuId(userId);
        }

        // 生成需求编号
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMddHHmmss");
        String xuqiubianhao = "XQ" + sdf.format(new Date()) + (int)(Math.random()*1000);
        tuoguanxuqiu.setXuqiubianhao(xuqiubianhao);

        tuoguanxuqiuService.insert(tuoguanxuqiu);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody TuoguanxuqiuEntity tuoguanxuqiu, HttpServletRequest request){
        tuoguanxuqiu.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 自动设置当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        if(userId != null) {
            tuoguanxuqiu.setYonghuId(userId);
        }

        // 生成需求编号
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMddHHmmss");
        String xuqiubianhao = "XQ" + sdf.format(new Date()) + (int)(Math.random()*1000);
        tuoguanxuqiu.setXuqiubianhao(xuqiubianhao);

        tuoguanxuqiuService.insert(tuoguanxuqiu);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody TuoguanxuqiuEntity tuoguanxuqiu, HttpServletRequest request){
        // 权限验证：普通用户只能修改自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            TuoguanxuqiuEntity entity = tuoguanxuqiuService.selectById(tuoguanxuqiu.getId());
            if(entity != null && !userId.equals(entity.getYonghuId())) {
                return R.error("无权修改他人的托管需求");
            }
        }

        tuoguanxuqiuService.updateById(tuoguanxuqiu);
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids, HttpServletRequest request){
        // 权限验证：普通用户只能删除自己的数据
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            for(Long id : ids) {
                TuoguanxuqiuEntity entity = tuoguanxuqiuService.selectById(id);
                if(entity != null && !userId.equals(entity.getYonghuId())) {
                    return R.error("无权删除他人的托管需求");
                }
            }
        }

        tuoguanxuqiuService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }










}
